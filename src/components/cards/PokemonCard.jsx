import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCard } from '@/context/CardContext';
import { DraggableSticker } from '@/components/card/DraggableSticker';
import { Polaroid, CardMessageBox } from '@/components/ui';
import { EmojiStamp } from '@/components/card/EmojiStamp';
import TertiaryLiquidGlassButton from '@/components/ui/TertiaryLiquidGlassButton';
import { STICKERS } from '@/data/cardData';
import CardParticleReveal from '@/components/cards/CardParticleReveal';

export function PokemonCardFront({
  onOpenEditTitle,
  onOpenQuickPicker,
  isPreview = false,
  holoTilt = null,
  artworkRevealPhase = null,
  artworkRevealRunId = 0,
}) {
  const { state, pokemonCard } = useCard();
  const holoUid = React.useId();
  const artworkSrc = pokemonCard?.image || '/pokemon/001-003-squirtle.png';

  const hasTilt = Boolean(holoTilt);
  const tiltX = hasTilt ? Math.max(-0.6, Math.min(0.6, holoTilt.x || 0)) : 0;
  const tiltY = hasTilt ? Math.max(-0.6, Math.min(0.6, holoTilt.y || 0)) : 0;
  const bgPosX = 50 + tiltX * 65;
  const bgPosY = 50 + tiltY * 65;
  const glareX = 50 + tiltX * 95;
  const glareY = 50 + tiltY * 95;
  const tiltIntensity = Math.min(1, Math.hypot(tiltX, tiltY) * 1.6);

  return (
    <div 
      onClick={!isPreview && onOpenQuickPicker ? () => onOpenQuickPicker('frontArtwork') : undefined}
      onContextMenu={(e) => e.preventDefault()} className={`relative w-full h-full aspect-[688/960] rounded-[16px] ${isPreview ? 'border-none' : 'border border-[#95a0a6]/60'} overflow-hidden shadow-2xl select-none no-callout bg-transparent @container ${!isPreview && onOpenQuickPicker ? 'cursor-pointer lg:cursor-default' : ''}`} 
      style={{ containerType: "inline-size" }}
    >
      {/* Real Pokemon Card Image - Isolated Pure-Opacity Crossfade (180ms) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden isolate"
        style={{ isolation: 'isolate', contain: 'paint' }}
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={pokemonCard?.image || '/pokemon/001-003-squirtle.png'}
            src={pokemonCard?.image || '/pokemon/001-003-squirtle.png'}
            alt={pokemonCard?.name || 'Pokemon Card Front'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none no-callout"
            draggable={false}
            decoding="async"
            loading="eager"
          />
        </AnimatePresence>
      </div>

      {/* Layer 1: Full-card diagonal prismatic foil beams (print-safe overlay keeps #000 text crisp) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[5] pointer-events-none mix-blend-overlay"
        style={{
          opacity: 0.50 + tiltIntensity * 0.2,
          backgroundImage:
            'repeating-linear-gradient(122deg, rgba(255,70,150,0.34) 0%, rgba(255,195,65,0.30) 9%, rgba(110,245,145,0.28) 18%, rgba(65,220,255,0.36) 27%, rgba(155,115,255,0.34) 36%, rgba(255,255,255,0.42) 44%, rgba(255,70,150,0.34) 52%)',
          backgroundSize: '240% 240%',
          backgroundPosition: `${bgPosX}% ${bgPosY}%`,
        }}
      />

      {/* Layer 2: Fine metallic micro-glitter grain (<img> ensures print-sheet capture pre-rasterizes it) */}
      <img
        src="/assets/pokemon-back/card-foil.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover z-[6] pointer-events-none select-none no-callout mix-blend-soft-light opacity-[0.26]"
        draggable={false}
      />

      {/* Layer 3: Artwork-window Cosmos Holo (diagonal counter-parallax sheen + starburst/bokeh vector SVG) */}
      <div
        aria-hidden="true"
        className="absolute top-[9.8%] left-[7.6%] w-[84.8%] h-[37.7%] rounded-[3px] overflow-hidden z-[7] pointer-events-none"
      >
        <div
          className="absolute inset-0 mix-blend-screen"
          style={{
            opacity: 0.30 + tiltIntensity * 0.24,
            backgroundImage:
              'repeating-linear-gradient(118deg, rgba(255,255,255,0) 0%, rgba(120,245,255,0.42) 12%, rgba(255,115,215,0.38) 24%, rgba(255,235,110,0.40) 36%, rgba(145,255,165,0.35) 48%, rgba(255,255,255,0) 60%)',
            backgroundSize: '240% 240%',
            backgroundPosition: `${100 - bgPosX}% ${100 - bgPosY}%`,
          }}
        />
        <svg
          viewBox="0 0 340 210"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen"
          style={hasTilt ? { transform: `translate3d(${-tiltX * 8}px, ${-tiltY * 6}px, 0)` } : undefined}
        >
          <defs>
            <radialGradient id={`${holoUid}-cyan`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7CF3FF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#7CF3FF" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${holoUid}-pink`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF8AE2" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FF8AE2" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${holoUid}-gold`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE875" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FFE875" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Cosmos bokeh orbs (top-left x < 58, y < 58 kept clear for Stage 2 Haunter badge) */}
          <circle cx="96" cy="40" r="18" fill={`url(#${holoUid}-cyan)`} opacity="0.42" />
          <circle cx="242" cy="34" r="22" fill={`url(#${holoUid}-pink)`} opacity="0.38" />
          <circle cx="305" cy="86" r="16" fill={`url(#${holoUid}-gold)`} opacity="0.44" />
          <circle cx="48" cy="138" r="20" fill={`url(#${holoUid}-gold)`} opacity="0.36" />
          <circle cx="144" cy="166" r="14" fill={`url(#${holoUid}-pink)`} opacity="0.40" />
          <circle cx="272" cy="162" r="21" fill={`url(#${holoUid}-cyan)`} opacity="0.48" />
          <circle cx="198" cy="96" r="10" fill={`url(#${holoUid}-gold)`} opacity="0.34" />
          {/* 4-point cosmos starburst sparkles */}
          <path d="M88 18 L90.2 25.8 L98 28 L90.2 30.2 L88 38 L85.8 30.2 L78 28 L85.8 25.8 Z" fill="#FFFFFF" opacity="0.56" />
          <path d="M168 30 L169.5 35.5 L175 37 L169.5 38.5 L168 44 L166.5 38.5 L161 37 L166.5 35.5 Z" fill="#E6FCFF" opacity="0.50" />
          <path d="M278 20 L280 27 L287 29 L280 31 L278 38 L276 31 L269 29 L276 27 Z" fill="#FFF5C2" opacity="0.58" />
          <path d="M312 118 L313.6 123.4 L319 125 L313.6 126.6 L312 132 L310.4 126.6 L305 125 L310.4 123.4 Z" fill="#FFFFFF" opacity="0.52" />
          <path d="M254 110 L255.8 116.2 L262 118 L255.8 119.8 L254 126 L252.2 119.8 L246 118 L252.2 116.2 Z" fill="#E6FCFF" opacity="0.48" />
          <path d="M294 176 L296.4 184.6 L305 187 L296.4 189.4 L294 198 L291.6 189.4 L283 187 L291.6 184.6 Z" fill="#FFF5C2" opacity="0.55" />
          <path d="M206 180 L207.4 185 L212.4 186.4 L207.4 187.8 L206 192.8 L204.6 187.8 L199.6 186.4 L204.6 185 Z" fill="#FFFFFF" opacity="0.45" />
          <path d="M108 172 L109.8 178.2 L116 180 L109.8 181.8 L108 188 L106.2 181.8 L100 180 L106.2 178.2 Z" fill="#E6FCFF" opacity="0.50" />
          <path d="M36 164 L38 171 L45 173 L38 175 L36 182 L34 175 L27 173 L34 171 Z" fill="#FFF5C2" opacity="0.56" />
          <path d="M64 96 L65.3 100.7 L70 102 L65.3 103.3 L64 108 L62.7 103.3 L58 102 L62.7 100.7 Z" fill="#FFFFFF" opacity="0.44" />
        </svg>
      </div>

      {/* Opt-in fractal noise ASCII dissolve over #000000 + grid (covers BOTH Pokémon artwork & holo layer) */}
      {artworkRevealPhase !== null && (
        <div
          aria-hidden="true"
          className="absolute top-[9.8%] left-[7.6%] w-[84.8%] h-[37.7%] rounded-[3px] overflow-hidden z-[8] pointer-events-none"
        >
          <CardParticleReveal
            phase={artworkRevealPhase}
            runId={artworkRevealRunId}
            artworkSrc={artworkSrc}
            cropRect={{ x: 0.076, y: 0.098, w: 0.848, h: 0.377 }}
            durationMs={1550}
          />
        </div>
      )}

      {/* Layer 4: Live Tilt Specular Rainbow Glare (active only during tilt preview / reveal) */}
      {hasTilt && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[8] pointer-events-none mix-blend-soft-light"
          style={{
            opacity: 0.35 + tiltIntensity * 0.45,
            background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.92) 0%, rgba(135,240,255,0.35) 26%, rgba(255,130,220,0.22) 48%, transparent 70%)`,
          }}
        />
      )}

      {/* Equipped Sticker if selected */}
      {state?.stickers?.filter(s => s.side === 'front').map(sticker => ( <DraggableSticker key={sticker.id} stickerData={sticker} isPreview={isPreview} /> ))}

      {/* Subject Box matching reference: white box with red border and magenta edit pencil */}
        <div 
          onClick={isPreview ? undefined : (e) => { e.stopPropagation(); onOpenEditTitle?.(); }}
          className={`absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[73.1%] h-[21%] -rotate-[2deg] z-20 group antialiased ${isPreview ? '' : 'cursor-pointer active:scale-[0.98]'}`}
          style={{ WebkitFontSmoothing: 'antialiased', MozOsxFontSmoothing: 'grayscale' }}
        >
          {/* Outer White Box with Shadow (Matches Figma exact structure) */}
            <div className="w-full h-full bg-white p-[1.2cqw] rounded-[4cqw] shadow-[2px_2px_2px_0.5px_rgba(0,0,0,0.25)]">
              {/* Inner Red Border Box */}
              <div className="w-full h-full border-[1.2cqw] border-[#FF0000] rounded-[3cqw] px-[2cqw] flex flex-col justify-center items-center overflow-hidden">
                <p className="font-['Vampiro_One'] text-[6.39cqw] text-center text-black leading-[1.1] whitespace-pre-line tracking-[-0.01em] line-clamp-2 max-w-full overflow-hidden antialiased" style={{ WebkitFontSmoothing: "antialiased", MozOsxFontSmoothing: "grayscale" }}>
                  {state.subject ?? ''}
                </p>
              </div>
            </div>
  
          {/* Edit Button Wrapper */}
          <div className="absolute -bottom-[12px] -right-[12px] z-50 pointer-events-auto flex items-center justify-center">
            {onOpenEditTitle && <TertiaryLiquidGlassButton onClick={onOpenEditTitle} />}
          </div>
              </div>
    </div>
  );
}

const MONTH_MAP = {
  JAN: '01',
  FEB: '02',
  MAR: '03',
  APR: '04',
  MAY: '05',
  JUN: '06',
  JUL: '07',
  AUG: '08',
  SEP: '09',
  OCT: '10',
  NOV: '11',
  DEC: '12',
};

function computeTrainerIdNumber(dob, name) {
  let datePart = '00251996';
  const rawDob = (dob || '').trim().toUpperCase();
  if (rawDob) {
    const monthMatch = rawDob.match(/\b(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)[A-Z]*\b/);
    const dayMatch = rawDob.match(/\b(\d{1,2})\b/);
    const yearMatch = rawDob.match(/\b(\d{4})\b/);
    if (monthMatch && dayMatch && yearMatch) {
      const mm = MONTH_MAP[monthMatch[1]];
      const dd = dayMatch[1].padStart(2, '0');
      datePart = `${mm}${dd}${yearMatch[1]}`;
    } else {
      const digits = rawDob.replace(/\D/g, '');
      if (digits.length > 0) {
        datePart = digits.padEnd(8, '0').slice(0, 8);
      }
    }
  }

  let initials = 'BL';
  const cleanedName = (name || '').trim().replace(/[^a-zA-Z\s]/g, '');
  const words = cleanedName.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    initials = `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
  } else if (words.length === 1 && words[0].length >= 2) {
    initials = words[0].slice(0, 2).toUpperCase();
  } else if (words.length === 1) {
    initials = `${words[0][0]}X`.toUpperCase();
  }

  return `${datePart}${initials}`;
}

export function PokemonCardBack({ onOpenEditMessage, onOpenQuickPicker, isPreview = false }) {
  const { state, pokemonCard } = useCard();
  const sealClipId = React.useId();
  const postmarkId = React.useId();

  const backPhoto = 
    state.selectedBackImage === 'landscape' ? '/assets/polaroid-defaults/image1.png' :
    state.selectedBackImage === 'portrait' ? '/assets/polaroid-defaults/image2.png' :
    state.selectedBackImage === 'none' ? null :
    state.selectedBackImage;

  if (state.pokemonSubtype === 'trainer') {
    const trainerDisplayName = state.trainerName || state.to || '';
    const trainerIdNumber = computeTrainerIdNumber(state.trainerDob, trainerDisplayName);

    return (
      <div onContextMenu={(e) => e.preventDefault()} className={`relative w-full h-full aspect-[688/960] rounded-[16px] overflow-hidden shadow-2xl select-none no-callout bg-transparent @container`} style={{ containerType: "inline-size" }}>
        <img
          src="/assets/pokemon-back/base-card-back.png"
          alt="Pokemon Card Back"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none no-callout"
          draggable={false}
        />

        <EmojiStamp 
          emoji={state.stampEmoji} 
          className="top-[14.1%] left-[38.3%] z-30" 
          onClick={!isPreview && onOpenQuickPicker ? () => onOpenQuickPicker('stamp') : undefined}
        />

        {/* Silver Metallic Frame Container (Hidden when 'None' is selected on Trainer Card) */}
        {state.selectedBackImage !== 'none' && (
        <div className="absolute top-[27.92%] left-1/2 -translate-x-1/2 w-[88.08%] h-[68.33%] z-20 rounded-[4.6cqw]">
          
          {/* User Photo (z-0, bottom) */}
          <div 
            onClick={!isPreview && onOpenQuickPicker ? (e) => { e.stopPropagation(); onOpenQuickPicker('polaroid'); } : undefined}
            className={`absolute top-[17.38%] left-[4.29%] w-[92.41%] h-[69.82%] overflow-hidden rounded-[4.6cqw] z-0 ${!isPreview && onOpenQuickPicker ? 'cursor-pointer' : ''}`}
          >
            {backPhoto || pokemonCard?.image ? (
              <img src={backPhoto || pokemonCard?.image} className="w-full h-full object-cover pointer-events-none select-none no-callout" alt="Trainer" draggable={false} />
            ) : (
              <img src="/assets/pokemon-back/trainer-user-image.png" className="w-full h-full object-cover pointer-events-none select-none no-callout" alt="Trainer Default" draggable={false} />
            )}
          </div>

          {/* Clean Silver Frame (z-10, sits on top of photo) */}
          <img src="/assets/pokemon-back/trainer-card-frame.png" alt="Silver Frame" className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none no-callout z-10" style={{ filter: 'drop-shadow(2px 2px 3px rgba(0, 0, 0, 0.38))' }} draggable={false} />

          {/* Name Pill (Top Left, z-20) */}
          <div
            onClick={!isPreview ? onOpenEditMessage : undefined}
            className={`absolute top-[12.6%] left-[4.2%] w-[68%] h-[12.2%] bg-white p-[0.9cqw] rounded-[3.5cqw] shadow-[1cqw_1cqw_0.5cqw_rgba(0,0,0,0.4)] z-30 transform -rotate-3 ${isPreview ? '' : 'cursor-pointer'}`}
          >
            <div className="w-full h-full border-[0.95cqw] border-[#FF0000] rounded-[2.7cqw] px-[3.5%] flex items-center justify-center overflow-hidden">
              <span className={`font-['Vampiro_One'] ${trainerDisplayName.length > 11 ? 'text-[4.25cqw]' : 'text-[5.0cqw]'} leading-none pt-[0.35cqw] tracking-wide text-center truncate max-w-full block ${trainerDisplayName ? 'text-[#000000]' : 'text-black/35'}`}>
                {trainerDisplayName || (!isPreview ? 'Your Name' : '')}
              </span>
            </div>
          </div>

          {/* "TRAINER ID" Label (Bottom, z-20) */}
          <div className="absolute bottom-[0.5%] left-[0.1%] w-[99.67%] h-[30.8%] z-30">
              <div className="absolute -bottom-[12px] -right-[12px] z-50 pointer-events-auto flex items-center justify-center">
                {onOpenEditMessage && <TertiaryLiquidGlassButton onClick={onOpenEditMessage} />}
              </div>
              <div
                onClick={!isPreview ? onOpenEditMessage : undefined}
                className={`w-full h-full bg-white p-[0.9cqw] rounded-[4.5cqw] shadow-[1cqw_1cqw_0.5cqw_rgba(0,0,0,0.4)] ${isPreview ? '' : 'cursor-pointer'}`}
              >
              <div className="w-full h-full border-[1.1cqw] border-[#FF0000] rounded-[3.8cqw] flex flex-col overflow-hidden bg-[#FAF6EC]">
                <div
                  className="w-full h-[32%] relative flex items-center justify-between px-[3.2cqw] border-b-[0.55cqw] border-[#111111] shrink-0"
                  style={{ background: 'linear-gradient(118deg, #FF0000 0%, #FF0000 50%, #111111 50%, #111111 54.5%, #FF0000 54.5%, #FF0000 58%, #111111 58%, #111111 100%)' }}
                >
                  <span className="font-['Instrument_Sans',Inter,sans-serif] font-extrabold uppercase tracking-[0.07em] text-white text-[4.1cqw] leading-none whitespace-nowrap">Trainer ID</span>
                  <span className="font-['Instrument_Sans',Inter,sans-serif] font-semibold uppercase tracking-[0.04em] text-white/95 text-[2.3cqw] leading-none tabular-nums whitespace-nowrap">
                    <span className="text-white/60 mr-[0.7cqw]">EXP</span>31 JAN 3025
                  </span>
                </div>
                <div className="flex-1 w-full bg-[#FAF6EC] px-[3.2cqw] py-[1.2cqw] flex items-center justify-between gap-[2cqw] font-['Instrument_Sans',Inter,sans-serif]">
                  {!state.trainerDob && !state.trainerMain && state.trainerBio ? (
                    <span className="flex-1 min-w-0 font-medium text-[3.5cqw] text-[#111111] truncate block">
                      {state.trainerBio}
                    </span>
                  ) : (
                    <div className="flex-1 min-w-0 flex flex-col justify-center gap-[0.6cqw]">
                      <div className="flex items-baseline gap-[1.2cqw] min-w-0">
                        <span className="font-bold text-[#5C5952] text-[2.5cqw] tracking-[0.04em] uppercase shrink-0">DOB:</span>
                        <span className={`font-semibold text-[2.95cqw] leading-[1.15] uppercase tracking-[0.02em] tabular-nums truncate ${state.trainerDob ? 'text-[#111111]' : 'text-black/35'}`}>
                          {state.trainerDob || (!isPreview ? '11 OCT 2016' : '—')}
                        </span>
                      </div>
                      <div className="flex items-baseline gap-[1.2cqw] min-w-0">
                        <span className="font-bold text-[#5C5952] text-[2.5cqw] tracking-[0.04em] uppercase shrink-0">MAIN:</span>
                        <span className={`font-semibold text-[2.95cqw] leading-[1.15] uppercase tracking-[0.02em] truncate ${state.trainerMain ? 'text-[#111111]' : 'text-black/35'}`}>
                          {state.trainerMain || (!isPreview ? 'PSYDUCK' : '—')}
                        </span>
                      </div>
                      <div className="flex items-baseline gap-[1.2cqw] min-w-0">
                        <span className="font-bold text-[#5C5952] text-[2.5cqw] tracking-[0.04em] uppercase shrink-0">ID#:</span>
                        <span className="font-semibold text-[2.8cqw] leading-[1.15] uppercase tracking-[0.04em] tabular-nums text-[#2A2926] truncate">
                          {trainerIdNumber}
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="shrink-0 relative flex items-center justify-center w-[13.2cqw] h-[13.2cqw] mr-[2cqw] -mt-[0.8cqw] rounded-full overflow-hidden pointer-events-none select-none">
                    <svg viewBox="0 0 195 195" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full block">
                      <defs>
                        <clipPath id={sealClipId}>
                          <circle cx="97.5" cy="97.5" r="91.5" />
                        </clipPath>
                      </defs>
                      <g clipPath={`url(#${sealClipId})`}>
                        {/* Lower hemisphere base */}
                        <circle cx="97.5" cy="97.5" r="92" fill="#FAD03A" />
                        {/* Lower concentric shadow ring */}
                        <circle cx="113" cy="68" r="102" fill="#FFB422" />
                        {/* Lower inner golden pool right beneath button */}
                        <circle cx="114" cy="64" r="71" fill="#FAD03A" />
                        {/* Upper dome base */}
                        <path d="M 0 0 H 195 V 104 Q 108 50 0 76 Z" fill="#FFB422" />
                        {/* Upper dome orange right/left edge shading */}
                        <path d="M 148 0 H 195 V 106 Q 168 84 148 56 Z" fill="#E36D00" opacity="0.45" />
                        <path d="M 0 0 H 58 Q 34 38 14 76 L 0 78 Z" fill="#E36D00" opacity="0.28" />
                        {/* Upper dome bright yellow-gold top highlight */}
                        <ellipse cx="86" cy="28" rx="46" ry="22" fill="#FAD03A" opacity="0.72" />
                        {/* Curved equator band */}
                        <path d="M -2 76 Q 108 46 197 104" stroke="#E36D00" strokeWidth="16" strokeLinecap="round" fill="none" />
                        {/* Tilted center button */}
                        <circle cx="113" cy="69" r="30" fill="#E36D00" />
                        <circle cx="113" cy="69" r="17.5" fill="#FAD03A" />
                        <circle cx="108" cy="63" r="5" fill="#FFF6BF" opacity="0.6" />
                      </g>
                      <circle cx="97.5" cy="97.5" r="91.5" stroke="#E36D00" strokeWidth="6.5" fill="none" />
                    </svg>
                    {/* Iridescent prismatic rainbow sheen */}
                    <div
                      className="absolute inset-0 rounded-full mix-blend-overlay opacity-65 pointer-events-none"
                      style={{
                        background: 'linear-gradient(125deg, rgba(255,60,180,0.45) 0%, rgba(255,215,70,0.2) 22%, rgba(75,235,255,0.6) 44%, rgba(165,255,120,0.45) 64%, rgba(175,115,255,0.55) 82%, rgba(255,140,60,0.4) 100%)',
                      }}
                    />
                    {/* Micro-glitter foil grain (<img> ensures print-sheet capture pre-rasterizes it) */}
                    <img
                      src="/assets/pokemon-back/card-foil.png"
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover rounded-full mix-blend-overlay opacity-45 pointer-events-none select-none no-callout"
                      draggable={false}
                    />
                    {/* Animated diagonal holographic light sweep (locked cleanly in print/preview) */}
                    <div
                      className={`absolute -inset-[25%] ${isPreview ? '' : 'trainer-seal-holo-sweep'} mix-blend-soft-light opacity-75 pointer-events-none`}
                      style={{
                        ...(isPreview ? { transform: 'translate3d(-12%, 0, 0) rotate(24deg)' } : {}),
                        background: 'linear-gradient(90deg, transparent 20%, rgba(255,255,255,0.85) 45%, rgba(120,240,255,0.75) 52%, rgba(255,140,235,0.65) 58%, transparent 80%)',
                      }}
                    />
                    {/* Embossed metallic foil rim */}
                    <div
                      className="absolute inset-0 rounded-full pointer-events-none"
                      style={{
                        boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.75), inset 0 -1.5px 2px rgba(175,70,0,0.4)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            
            
          </div>

          
          {/* Reflection / Glare Layer (z-30, on top of frame and photo) */}
          <img src="/assets/pokemon-back/trainer-card-textures.png" alt="Card Textures" className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none no-callout z-20 opacity-70 mix-blend-hard-light" draggable={false} />
        </div>
        )}

        {state?.stickers?.filter(s => s.side === 'back').map(sticker => ( <DraggableSticker key={sticker.id} stickerData={sticker} isPreview={isPreview} /> ))}
      </div>
    );
  }

  // Base Pokemon Card Back
  return (
    <div className={`relative w-full h-full aspect-[688/960] rounded-[16px] overflow-hidden shadow-2xl select-none bg-transparent @container`} style={{ containerType: "inline-size" }}>
      <img
        src="/assets/pokemon-back/base-card-back.png"
        alt="Pokemon Card Back"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none no-callout"
        draggable={false}
      />

        {backPhoto && backPhoto !== 'none' && (
          <div 
            onClick={!isPreview && onOpenQuickPicker ? (e) => { e.stopPropagation(); onOpenQuickPicker('polaroid'); } : undefined}
            className={`absolute top-[14.1%] right-[6.4%] z-10 w-[40.2%] h-[33.2%] drop-shadow-[2px_4px_6px_rgba(0,0,0,0.5)] rounded-[8px] overflow-hidden -rotate-[4.8deg] ${!isPreview && onOpenQuickPicker ? 'cursor-pointer active:scale-[0.97]' : ''}`}
          >
            <Polaroid image={backPhoto} className="w-full h-full !shadow-none" />
            
            {/* Pokeball Card Textures (702:12751) */}
            <div 
              className="absolute inset-0 z-20 opacity-15 grayscale pointer-events-none mix-blend-multiply" 
              style={{ 
                backgroundImage: 'url(/assets/pokemon-back/pokeball-texture.png)', 
                backgroundSize: 'calc(195px * 0.15)',
                backgroundRepeat: 'repeat' 
              }} 
            />
            
            {/* Card Textures Foil (702:12752) */}
            <div 
              className="absolute inset-0 z-20 opacity-15 grayscale pointer-events-none mix-blend-multiply" 
              style={{ 
                backgroundImage: 'url(/assets/pokemon-back/card-foil.png)', 
                backgroundSize: 'cover' 
              }} 
            />
          </div>
        )}


        <EmojiStamp 
          emoji={state.stampEmoji} 
          className="top-[14.1%] left-[38.3%] z-20" 
          onClick={!isPreview && onOpenQuickPicker ? () => onOpenQuickPicker('stamp') : undefined}
        />

      <div className="absolute top-[42.7%] left-1/2 -translate-x-1/2 w-[87.8%] h-[52.3%] bg-white rounded-[14px] z-20 shadow-[2px_2px_2px_0.5px_rgba(0,0,0,0.25)] p-[3px] flex flex-col justify-center items-center gap-[10px]">
          <div className="w-full h-full border-[3px] border-[#FF0000] rounded-[12px] bg-white flex flex-col overflow-hidden relative">
            {/* Header (Seal 3: Flanking minimalist Pokéball marks) */}
            <div className="w-full h-[17.9%] bg-[#FF0000] flex items-center justify-center gap-[2.2cqw] shrink-0">
              <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[4.1cqw] h-[4.1cqw] opacity-90 shrink-0 pointer-events-none select-none">
                <circle cx="20" cy="20" r="16.5" stroke="#FFFFFF" strokeWidth="3.2" />
                <line x1="3.5" y1="20" x2="14" y2="20" stroke="#FFFFFF" strokeWidth="3.2" />
                <line x1="26" y1="20" x2="36.5" y2="20" stroke="#FFFFFF" strokeWidth="3.2" />
                <circle cx="20" cy="20" r="5.6" stroke="#FFFFFF" strokeWidth="3" />
              </svg>
              <span className="font-['Instrument_Sans',Inter,sans-serif] font-semibold text-[5.0cqw] text-white tracking-[0.01em] whitespace-nowrap">You've Got Mail</span>
              <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[4.1cqw] h-[4.1cqw] opacity-90 shrink-0 pointer-events-none select-none">
                <circle cx="20" cy="20" r="16.5" stroke="#FFFFFF" strokeWidth="3.2" />
                <line x1="3.5" y1="20" x2="14" y2="20" stroke="#FFFFFF" strokeWidth="3.2" />
                <line x1="26" y1="20" x2="36.5" y2="20" stroke="#FFFFFF" strokeWidth="3.2" />
                <circle cx="20" cy="20" r="5.6" stroke="#FFFFFF" strokeWidth="3" />
              </svg>
            </div>

            {/* Content Body */}
            <div className="flex-1 w-full px-[9.2%] pt-[8.1%] pb-[6.3%] flex flex-col justify-between">
              {/* To Line (B2: RPG cursor + Doto 900 + dotted underline) */}
              <div className="flex items-baseline w-[82%]">
                <span className="inline-flex items-baseline font-['Instrument_Sans',Inter,sans-serif] font-semibold text-[3.35cqw] text-[#2A2926] mr-[1.5cqw] leading-none shrink-0">
                  <span aria-hidden="true" className="text-[#FF0000] text-[2.6cqw] mr-[0.9cqw] leading-none relative -top-[0.15cqw]">▸</span>
                  To:
                </span>
                <div className="relative flex-1 min-w-0 border-b-[1.25px] border-dotted border-black/45 pb-[2px]">
                  <span className="relative font-['Doto',sans-serif] font-black text-[4.35cqw] text-[#111111] tracking-[-0.02em] leading-[1.05] truncate block">{state.to}</span>
                </div>
              </div>

              {/* Message */}
              <div className="w-full mt-[8%] mb-auto max-h-[124px] overflow-hidden group">
                 <p className="font-['Instrument_Sans',Inter,sans-serif] text-[3.55cqw] leading-[4.65cqw] font-normal text-[#141413] whitespace-pre-line text-left break-words">
                   {state.message || (!isPreview ? (
                     <span className="opacity-75 group-hover:opacity-100 transition-opacity duration-300">
                       Write your message...
                     </span>
                   ) : "")}
                 </p>
              </div>

              {/* Footer Row (Seal 1: Ink Postmark + B2 From Line) */}
              <div className="relative flex items-end justify-between w-full min-h-[12.5cqw]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute -left-[1.8cqw] -bottom-[2.2cqw] w-[15.2cqw] h-[15.2cqw] -rotate-[12deg] opacity-[0.36] pointer-events-none select-none"
                >
                  <defs>
                    <path id={`${postmarkId}-top`} d="M 22 60 A 38 38 0 0 1 98 60" />
                    <path id={`${postmarkId}-bot`} d="M 20 60 A 40 40 0 0 0 100 60" />
                  </defs>
                  <circle cx="60" cy="60" r="55" stroke="#D10000" strokeWidth="2.6" />
                  <circle cx="60" cy="60" r="49" stroke="#D10000" strokeWidth="1.2" strokeDasharray="4 3" />
                  <circle cx="60" cy="60" r="30.5" stroke="#D10000" strokeWidth="1.6" />
                  <text fill="#D10000" fontFamily="Instrument Sans, sans-serif" fontSize="10.2" fontWeight="700" letterSpacing="1.6">
                    <textPath href={`#${postmarkId}-top`} startOffset="50%" textAnchor="middle">POKÉ MAIL</textPath>
                  </text>
                  <text fill="#D10000" fontFamily="Instrument Sans, sans-serif" fontSize="9.2" fontWeight="700" letterSpacing="1.5">
                    <textPath href={`#${postmarkId}-bot`} startOffset="50%" textAnchor="middle">★ BLOOM ★</textPath>
                  </text>
                  <circle cx="60" cy="60" r="15.5" stroke="#D10000" strokeWidth="2.4" />
                  <line x1="44.5" y1="60" x2="54.2" y2="60" stroke="#D10000" strokeWidth="2.4" />
                  <line x1="65.8" y1="60" x2="75.5" y2="60" stroke="#D10000" strokeWidth="2.4" />
                  <circle cx="60" cy="60" r="5.5" stroke="#D10000" strokeWidth="2.3" />
                  <circle cx="60" cy="60" r="1.9" fill="#D10000" />
                </svg>

                {/* From Line */}
                <div className="flex items-baseline w-[68%] ml-auto pb-[0.6cqw]">
                  <span className="inline-flex items-baseline font-['Instrument_Sans',Inter,sans-serif] font-semibold text-[3.35cqw] text-[#2A2926] mr-[1.5cqw] leading-none shrink-0">
                    <span aria-hidden="true" className="text-[#FF0000] text-[2.6cqw] mr-[0.9cqw] leading-none relative -top-[0.15cqw]">▸</span>
                    From:
                  </span>
                  <div className="relative flex-1 min-w-0 border-b-[1.25px] border-dotted border-black/45 pb-[2px]">
                    <span className="relative font-['Doto',sans-serif] font-black text-[4.35cqw] text-[#111111] tracking-[-0.02em] leading-[1.05] truncate block">{state.from}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-[12px] -right-[12px] z-50 pointer-events-auto flex items-center justify-center ">
            {onOpenEditMessage && <TertiaryLiquidGlassButton onClick={onOpenEditMessage} />}
          </div>
        </div>

      {state?.stickers?.filter(s => s.side === 'back').map(sticker => ( <DraggableSticker key={sticker.id} stickerData={sticker} isPreview={isPreview} /> ))}
    </div>
  );
}














