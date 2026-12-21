import React, { useEffect, useLayoutEffect, useRef } from 'react';

const WAKE_GLYPHS = ['·', ':', '~', '°', '∘'];
const EDGE_GLYPHS = ['+', '*', '∗', '✧', '✦', '%', '&', '#'];
const MOTE_GLYPHS = ['✦', '✧', '·', '°', '*'];

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function hash2D(ix, iy, seed) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function valueNoise2D(x, y, seed) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);

  const a = hash2D(ix, iy, seed);
  const b = hash2D(ix + 1, iy, seed);
  const c = hash2D(ix, iy + 1, seed);
  const d = hash2D(ix + 1, iy + 1, seed);

  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm2D(x, y, seed) {
  return (
    valueNoise2D(x, y, seed) * 0.58 +
    valueNoise2D(x * 2, y * 2, seed + 17) * 0.28 +
    valueNoise2D(x * 4, y * 4, seed + 53) * 0.14
  );
}

function getDimsForAspect(aspect) {
  if (aspect > 1.2) {
    // Landscape Pokémon artwork window (~1.61:1)
    return { cols: 36, rows: 22, maskW: 96, maskH: 58 };
  }
  // Portrait flower artwork window (~0.71:1)
  return { cols: 32, rows: 44, maskW: 80, maskH: 112 };
}

function buildFallbackCells(cols, rows) {
  const cells = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const v = row / Math.max(1, rows - 1);
      const h = col / Math.max(1, cols - 1);
      const r = Math.round(130 + (1 - v) * 75 + Math.sin(h * Math.PI) * 30);
      const g = Math.round(165 + (1 - v) * 50);
      const b = Math.round(185 + v * 45);
      cells.push({
        col,
        row,
        r: clamp(r, 0, 255),
        g: clamp(g, 0, 255),
        b: clamp(b, 0, 255),
      });
    }
  }
  return cells;
}

function sampleImageToCells(img, cols, rows, cropRect) {
  const offscreen = document.createElement('canvas');
  offscreen.width = cols;
  offscreen.height = rows;
  const ctx = offscreen.getContext('2d', { willReadFrequently: true });
  if (!ctx) return buildFallbackCells(cols, rows);

  const iw = img.naturalWidth || img.width || 1;
  const ih = img.naturalHeight || img.height || 1;

  let sx = 0;
  let sy = 0;
  let sw = iw;
  let sh = ih;

  if (cropRect) {
    sx = iw * cropRect.x;
    sy = ih * cropRect.y;
    sw = iw * cropRect.w;
    sh = ih * cropRect.h;
  } else {
    const targetRatio = cols / rows;
    const srcRatio = iw / ih;
    if (srcRatio > targetRatio) {
      sw = ih * targetRatio;
      sx = (iw - sw) / 2;
    } else if (srcRatio < targetRatio) {
      sh = iw / targetRatio;
      sy = (ih - sh) / 2;
    }
  }

  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
  const { data } = ctx.getImageData(0, 0, cols, rows);

  const cells = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const idx = (row * cols + col) * 4;
      let r = data[idx];
      let g = data[idx + 1];
      let b = data[idx + 2];
      // Lift dark pixels so ASCII glows crisply over #000000 grid
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      if (lum < 60) {
        const boost = 60 - lum;
        r = Math.min(255, Math.round(r + boost * 1.1));
        g = Math.min(255, Math.round(g + boost * 1.12));
        b = Math.min(255, Math.round(b + boost * 1.18));
      }
      cells.push({ col, row, r, g, b });
    }
  }
  return cells;
}

function drawBlackGrid(ctx, w, h) {
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.065)';
  ctx.lineWidth = 1;
  const step = 20;

  ctx.beginPath();
  for (let x = 0.5; x < w; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = 0.5; y < h; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();
}

/**
 * Option A: Fast bottom-to-top 2D fBm fractal noise dissolve + glowing ASCII edge
 * over a crisp #000000 + blueprint grid cutout. Reveals both artwork and surface texture together.
 */
export default function CardParticleReveal({
  phase = 'hidden',
  runId = 0,
  artworkSrc = null,
  cropRect = null,
  durationMs = 1550,
  className = '',
  style = undefined,
}) {
  const canvasRef = useRef(null);
  const sampledRef = useRef(null);

  const cropX = cropRect?.x ?? null;
  const cropY = cropRect?.y ?? null;
  const cropW = cropRect?.w ?? null;
  const cropH = cropRect?.h ?? null;

  // Pre-sample artwork colors while idle so dissolve starts instantaneously
  useEffect(() => {
    const aspect = cropW && cropH ? (cropW * 688) / (cropH * 960) : 0.71;
    const dims = getDimsForAspect(aspect);
    sampledRef.current = { ...dims, cells: buildFallbackCells(dims.cols, dims.rows) };

    if (!artworkSrc || typeof Image === 'undefined') return;

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';

    img.onload = () => {
      if (cancelled) return;
      try {
        const rect = cropX !== null ? { x: cropX, y: cropY, w: cropW, h: cropH } : null;
        sampledRef.current = { ...dims, cells: sampleImageToCells(img, dims.cols, dims.rows, rect) };
      } catch {
        // Keep fallback palette if canvas readback fails
      }
    };

    img.src = artworkSrc;
    return () => {
      cancelled = true;
    };
  }, [artworkSrc, cropX, cropY, cropW, cropH]);

  // Paint static #000000 + blueprint grid when hidden, or run 1550ms organic fractal ASCII dissolve
  useLayoutEffect(() => {
    if (phase === 'done') return;
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const w = parent.offsetWidth || 320;
    const h = parent.offsetHeight || (cropW ? 180 : 440);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (phase === 'hidden') {
      drawBlackGrid(ctx, w, h);
      return;
    }

    // phase === 'weaving': 2D 3-octave fBm fractal noise dissolve + glowing ASCII leading edge
    const aspect = cropW && cropH ? (cropW * 688) / (cropH * 960) : 0.71;
    const sampled = sampledRef.current;
    const { cols, rows, maskW, maskH } = sampled || getDimsForAspect(aspect);
    const cells = sampled?.cells || buildFallbackCells(cols, rows);
    const seed = Math.floor(Math.random() * 99991) + 1;

    // Precompute normalized bottom-to-top fractal noise field for mask canvas
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = maskW;
    maskCanvas.height = maskH;
    const maskCtx = maskCanvas.getContext('2d');
    if (!maskCtx) return;

    const maskImgData = maskCtx.createImageData(maskW, maskH);
    const maskPixels = maskImgData.data;
    const field = new Float32Array(maskW * maskH);
    let minF = Infinity;
    let maxF = -Infinity;

    for (let y = 0; y < maskH; y++) {
      const yNorm = y / Math.max(1, maskH - 1);
      const bottomBias = (1 - yNorm) * 0.58;
      for (let x = 0; x < maskW; x++) {
        const xNorm = x / Math.max(1, maskW - 1);
        const val = bottomBias + fbm2D(xNorm * 3.4, yNorm * 4.6, seed) * 0.48;
        const idx = y * maskW + x;
        field[idx] = val;
        if (val < minF) minF = val;
        if (val > maxF) maxF = val;
      }
    }

    const fRange = Math.max(0.0001, maxF - minF);
    for (let i = 0; i < field.length; i++) {
      field[i] = (field[i] - minF) / fRange;
    }

    // Precompute ASCII cell positions, exact matching noise value, and prebuilt color strings
    const cellW = w / cols;
    const cellH = h / rows;
    const baseFontPx = clamp(Math.round(Math.min(cellW, cellH) * 1.28), 8, 13);
    const fontFamily = '"SF Mono", ui-monospace, Menlo, monospace';
    const fontWake = `500 ${Math.max(7, baseFontPx - 1)}px ${fontFamily}`;
    const fontEdge = `600 ${baseFontPx}px ${fontFamily}`;
    const fontSpark = `700 ${baseFontPx + 2}px ${fontFamily}`;

    const asciiCells = new Array(cells.length);
    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];
      const xNorm = (cell.col + 0.5) / cols;
      const yNorm = (cell.row + 0.5) / rows;
      const rawVal = (1 - yNorm) * 0.58 + fbm2D(xNorm * 3.4, yNorm * 4.6, seed) * 0.48;
      const f = clamp((rawVal - minF) / fRange, 0, 1);

      const gr = Math.min(255, Math.round(cell.r + (255 - cell.r) * 0.58));
      const gg = Math.min(255, Math.round(cell.g + (250 - cell.g) * 0.58));
      const gb = Math.min(255, Math.round(cell.b + (226 - cell.b) * 0.52));

      asciiCells[i] = {
        x: (cell.col + 0.5 + (Math.random() - 0.5) * 0.44) * cellW,
        y: (cell.row + 0.5 + (Math.random() - 0.5) * 0.44) * cellH,
        field: f,
        rgb: `rgb(${cell.r},${cell.g},${cell.b})`,
        glintRgb: `rgb(${gr},${gg},${gb})`,
        glyphSeed: Math.floor(Math.random() * 100),
        isSpark: Math.random() < 0.24,
      };
    }

    // ~36 delicate, slowly rising ambient ASCII sparkles
    const motes = new Array(36);
    const fixedColors = ['#FFF6D6', '#B8E986', '#FFFFFF'];
    for (let i = 0; i < motes.length; i++) {
      let color = fixedColors[i % fixedColors.length];
      if (Math.random() < 0.55 && cells.length > 0) {
        const s = cells[Math.floor(Math.random() * cells.length)];
        color = `rgb(${Math.min(255, s.r + 45)},${Math.min(255, s.g + 45)},${Math.min(255, s.b + 40)})`;
      }
      motes[i] = {
        startX: 6 + Math.random() * Math.max(1, w - 12),
        startY: h * (0.28 + Math.random() * 0.72),
        riseDist: h * (0.18 + Math.random() * 0.34),
        driftAmp: 6 + Math.random() * 14,
        phase: Math.random() * Math.PI * 2,
        spawnMs: Math.random() * (durationMs * 0.55),
        lifeMs: 520 + Math.random() * 400,
        glyph: MOTE_GLYPHS[i % MOTE_GLYPHS.length],
        color,
      };
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    let rafId = null;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = clamp(elapsed / durationMs, 0, 1);
      const progress = 0.5 - 0.5 * Math.cos(t * Math.PI);
      const threshold = -0.22 + progress * 1.48;
      const scrambleTick = Math.floor(elapsed / 135);

      // Pass 1: Pure #000000 + subtle blueprint grid
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      drawBlackGrid(ctx, w, h);

      // Pass 2: Smooth organic fractal noise carve-out revealing artwork + texture underneath
      for (let p = 0; p < field.length; p++) {
        const raw = clamp((threshold - field[p]) / 0.28, 0, 1);
        const smooth = raw * raw * (3 - 2 * raw);
        maskPixels[p * 4 + 3] = Math.round(smooth * 255);
      }
      maskCtx.putImageData(maskImgData, 0, 0);

      ctx.globalCompositeOperation = 'destination-out';
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(maskCanvas, 0, 0, w, h);

      // Pass 3: Soft artwork-colored ASCII frontier exhaling into the revealed artwork
      ctx.globalCompositeOperation = 'source-over';
      const tailFade = t > 0.8 ? clamp((1 - t) / 0.2, 0, 1) : 1;

      for (let i = 0; i < asciiCells.length; i++) {
        const c = asciiCells[i];
        const delta = c.field - threshold;
        if (delta <= -0.24 || delta >= 0.28) continue;

        if (delta > 0.06) {
          // Soft pre-ignition glyphs waking up gently on the black blueprint grid
          const wakeAlpha = clamp(1 - (delta - 0.06) / 0.22, 0, 1) * 0.48 * tailFade;
          if (wakeAlpha <= 0.02) continue;
          ctx.globalAlpha = wakeAlpha;
          ctx.fillStyle = c.rgb;
          ctx.font = fontWake;
          ctx.fillText(WAKE_GLYPHS[(c.glyphSeed + scrambleTick) % WAKE_GLYPHS.length], c.x, c.y);
        } else if (delta >= -0.09) {
          // Serene luminous frontier hugging the soft watercolor dissolve edge
          const edgeIntensity = 1 - Math.abs(delta + 0.015) / 0.09;
          ctx.globalAlpha = clamp((0.52 + edgeIntensity * 0.26) * tailFade, 0, 1);
          ctx.fillStyle = c.isSpark || edgeIntensity > 0.6 ? c.glintRgb : c.rgb;
          ctx.font = c.isSpark ? fontSpark : fontEdge;
          ctx.fillText(EDGE_GLYPHS[(c.glyphSeed + scrambleTick) % EDGE_GLYPHS.length], c.x, c.y);
        } else {
          // Softly fading luminous trail exhaling into the painting + texture
          const trailAlpha = clamp((delta + 0.24) / 0.15, 0, 1) * 0.5 * tailFade;
          if (trailAlpha <= 0.02) continue;
          ctx.globalAlpha = trailAlpha;
          ctx.fillStyle = c.glintRgb;
          ctx.font = fontEdge;
          ctx.fillText(EDGE_GLYPHS[c.glyphSeed % EDGE_GLYPHS.length], c.x, c.y);
        }
      }

      // Delicate slowly drifting ambient ASCII sparkles
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (elapsed < m.spawnMs || elapsed > m.spawnMs + m.lifeMs) continue;
        const mt = (elapsed - m.spawnMs) / m.lifeMs;
        const env = mt < 0.22 ? mt / 0.22 : 1 - (mt - 0.22) / 0.78;
        const alpha = clamp(env * 0.65 * tailFade, 0, 1);
        if (alpha <= 0.02) continue;
        const x = m.startX + Math.sin(mt * Math.PI * 2 + m.phase) * m.driftAmp;
        const y = m.startY - m.riseDist * Math.pow(mt, 0.82);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = m.color;
        ctx.font = fontSpark;
        ctx.fillText(m.glyph, x, y);
      }

      ctx.globalAlpha = 1;

      if (elapsed < durationMs) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, w, h);
    };
  }, [phase, runId, durationMs, cropW]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
      style={{ ...style, opacity: phase === 'done' ? 0 : 1 }}
    />
  );
}
