import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCard } from '@/context/CardContext';
import { DraggableSticker } from '@/components/card/DraggableSticker';
import { FlowerInfoPill } from '@/components/card/FlowerInfoPill';
import TertiaryLiquidGlassButton from '@/components/ui/TertiaryLiquidGlassButton';
import { EmojiStamp } from '@/components/card/EmojiStamp';
import { PolaroidFrame } from '@/components/card/PolaroidFrame';
import { FlowerNameBadge, FlowerUsecaseBadge, Polaroid, Stamp, CardSubjectBox, CardMessageBox } from '@/components/ui';
import CardParticleReveal from '@/components/cards/CardParticleReveal';

function computeTiltMetrics(holoTilt) {
  const hasTilt = Boolean(holoTilt);
  const tiltX = hasTilt ? Math.max(-0.6, Math.min(0.6, holoTilt.x || 0)) : 0;
  const tiltY = hasTilt ? Math.max(-0.6, Math.min(0.6, holoTilt.y || 0)) : 0;
  return {
    hasTilt,
    bgPosX: 50 + tiltX * 70,
    bgPosY: 50 + tiltY * 70,
    glareX: 50 + tiltX * 95,
    glareY: 50 + tiltY * 95,
    tiltIntensity: Math.min(1, Math.hypot(tiltX, tiltY) * 1.6),
  };
}

export function MetallicCardFront({
  onOpenEditTitle,
  onOpenQuickPicker,
  isPreview = false,
  holoTilt = null,
  artworkRevealPhase = null,
  artworkRevealRunId = 0,
}) {
  const { state, flower } = useCard();
  const { hasTilt, bgPosX, bgPosY, glareX, glareY, tiltIntensity } = computeTiltMetrics(holoTilt);
  const artworkSrc = flower?.image || '/assets/flower-illustrations/white_tulip.png';

  return (
    <div 
      onClick={!isPreview && onOpenQuickPicker ? () => onOpenQuickPicker('frontArtwork') : undefined}
      className={`relative w-full h-full aspect-[688/960] rounded-[16px] overflow-hidden shadow-2xl select-none bg-transparent @container ${!isPreview && onOpenQuickPicker ? 'cursor-pointer lg:cursor-default' : ''}`} 
      style={{ containerType: "inline-size" }}
    >
      {/* Background artwork - Isolated Pure-Opacity Crossfade (180ms) */}
      <div 
        className="absolute inset-[clamp(10px,3.3cqw,12px)] overflow-hidden rounded-none isolate"
        style={{ 
          isolation: 'isolate', 
          contain: 'paint layout',
          transform: 'translate3d(0, 0, 0)',
          WebkitTransform: 'translate3d(0, 0, 0)',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden'
        }}
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={artworkSrc}
            src={artworkSrc}
            alt="Metallic Card Flower"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none no-callout"
            style={{
              transform: 'translate3d(0, 0, 0)',
              WebkitTransform: 'translate3d(0, 0, 0)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden'
            }}
            draggable={false}
            decoding="async"
            loading="eager"
          />
        </AnimatePresence>
      </div>

      {/* Anchored Title Pill Layer with Transform Containment */}
      <div 
        className="absolute inset-0 pointer-events-none z-50 overflow-visible isolate"
        style={{
          isolation: 'isolate',
          contain: 'layout paint',
          transform: 'translate3d(0, 0, 0)',
          WebkitTransform: 'translate3d(0, 0, 0)',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      >
        <FlowerInfoPill variant="front" />
      </div>

      {/* 50%-Gray Frosted Sandblasted Pewter Texture on Flower Artwork (Option D, zero color/saturation loss) */}
      <div
        aria-hidden="true"
        className="absolute inset-[clamp(10px,3.3cqw,12px)] overflow-hidden pointer-events-none mix-blend-overlay opacity-[0.48] z-[11]"
      >
        <img
          src="/assets/bloom/metallic_grain_bump.png?v=2"
          alt=""
          className="w-full h-full object-cover select-none no-callout"
          draggable={false}
        />
      </div>

      {/* Inner Metallic Bevel on Artwork Window */}
      <div
        aria-hidden="true"
        className="absolute inset-[clamp(10px,3.3cqw,12px)] pointer-events-none z-[12]"
        style={{
          boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.55), inset 0 -1px 3px rgba(0,0,0,0.35)',
        }}
      />

      {/* Opt-in fractal noise ASCII dissolve over #000000 + grid (covers flower, pewter texture, & title card) */}
      {artworkRevealPhase !== null && (
        <div className="absolute inset-[clamp(10px,3.3cqw,12px)] overflow-hidden rounded-none pointer-events-none z-[35]">
          <CardParticleReveal
            phase={artworkRevealPhase}
            runId={artworkRevealRunId}
            artworkSrc={artworkSrc}
            durationMs={1550}
          />
        </div>
      )}

      {/* Silver Frame Overlay */}
      <img 
        src="/assets/polaroid-defaults/metallic_frame.png" 
        alt="" 
        className="absolute inset-0 w-full h-full rounded-[16px] pointer-events-none select-none no-callout z-20" 
        style={{
          transform: 'translate3d(0, 0, 0)',
          WebkitTransform: 'translate3d(0, 0, 0)',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
        draggable={false}
      />

      {/* Anisotropic Brushed-Chrome Diagonal Band */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[16px] pointer-events-none mix-blend-overlay z-[22]"
        style={{
          opacity: 0.48 + tiltIntensity * 0.24,
          backgroundImage:
            'linear-gradient(128deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.68) 18%, rgba(210,224,238,0.18) 32%, rgba(45,52,60,0.30) 48%, rgba(255,250,240,0.72) 64%, rgba(190,210,228,0.16) 78%, rgba(255,255,255,0.52) 100%)',
          backgroundSize: '230% 230%',
          backgroundPosition: `${bgPosX}% ${bgPosY}%`,
        }}
      />

      {/* Fine Brushed-Metal Grain (<img> ensures print-sheet capture pre-rasterizes it) */}
      <img
        src="/assets/pokemon-back/card-foil.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full rounded-[16px] object-cover pointer-events-none select-none no-callout mix-blend-soft-light opacity-[0.16] z-[23]"
        draggable={false}
      />

      {/* Live Tilt Chrome Specular Highlight (active only during tilt preview / reveal) */}
      {hasTilt && (
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[16px] pointer-events-none mix-blend-soft-light z-[24]"
          style={{
            opacity: 0.38 + tiltIntensity * 0.42,
            background: `radial-gradient(ellipse 65% 45% at ${glareX}% ${glareY}%, rgba(255,255,255,0.95) 0%, rgba(225,238,255,0.42) 32%, rgba(255,244,218,0.18) 54%, transparent 74%)`,
          }}
        />
      )}

      {state?.stickers?.filter(s => s.side === 'front').map(sticker => ( <DraggableSticker key={sticker.id} stickerData={sticker} isPreview={isPreview} /> ))} 

      {/* Subject Box */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="absolute bottom-[4.5%] inset-x-0 mx-auto w-[86%] aspect-[738/474] z-30 antialiased" style={{ WebkitFontSmoothing: "antialiased", MozOsxFontSmoothing: "grayscale" }}
      >
        <CardSubjectBox variant="metallic" onClick={onOpenEditTitle} isPreview={isPreview} className="w-full h-full" />
      </div>
    </div>
  );
}

export function MetallicCardBack({ onOpenEditMessage, onOpenQuickPicker, isPreview = false, holoTilt = null }) {
  const { state, flower, dispatch } = useCard();
  const [isEditing, setIsEditing] = useState(false);
  const { hasTilt, bgPosX, bgPosY, glareX, glareY, tiltIntensity } = computeTiltMetrics(holoTilt);

  const getBackImageSrc = () => {
    if (state.selectedBackImage === 'none') return null;
    if (state.selectedBackImage === 'portrait') return '/assets/polaroid-defaults/image2.png';
    if (state.selectedBackImage === 'landscape') return '/assets/polaroid-defaults/image1.png';
    return state.selectedBackImage;
  };
  const backImageSrc = getBackImageSrc();

  return (
    <div className={`relative w-full h-full aspect-[688/960] rounded-[16px] ${isPreview ? 'border-none' : 'border border-[#95a0a6]/60'} overflow-hidden shadow-2xl select-none bg-transparent @container`} style={{ containerType: "inline-size" }}>
      <img
        src="/assets/bloom/metallic_back.png"
        alt="Metallic Card Back"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none no-callout"
        draggable={false}
      />

      {/* Anisotropic Brushed-Chrome Diagonal Band */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none mix-blend-overlay z-[5]"
        style={{
          opacity: 0.34 + tiltIntensity * 0.24,
          backgroundImage:
            'linear-gradient(128deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.68) 18%, rgba(210,224,238,0.18) 32%, rgba(45,52,60,0.30) 48%, rgba(255,250,240,0.72) 64%, rgba(190,210,228,0.16) 78%, rgba(255,255,255,0.52) 100%)',
          backgroundSize: '230% 230%',
          backgroundPosition: `${bgPosX}% ${bgPosY}%`,
        }}
      />

      {/* Live Tilt Chrome Specular Highlight (active only during tilt preview / reveal) */}
      {hasTilt && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none mix-blend-soft-light z-[6]"
          style={{
            opacity: 0.30 + tiltIntensity * 0.38,
            background: `radial-gradient(ellipse 65% 45% at ${glareX}% ${glareY}%, rgba(255,255,255,0.95) 0%, rgba(225,238,255,0.42) 32%, rgba(255,244,218,0.18) 54%, transparent 74%)`,
          }}
        />
      )}

      {/* Anchored Title Pill Layer */}
      <div className="absolute inset-0 pointer-events-none z-50 overflow-visible">
        <FlowerInfoPill variant="back" />
      </div>

      <div className="absolute inset-0 pointer-events-none translate-y-[clamp(10px,2.8%,15px)] z-10">
        {state.selectedBackImage && state.selectedBackImage !== 'none' && backImageSrc && (
          <PolaroidFrame 
            imageSrc={backImageSrc} 
            showWashiTape={true}
            onClick={!isPreview && onOpenQuickPicker ? () => onOpenQuickPicker('polaroid') : undefined}
          />
        )}
        <EmojiStamp 
          emoji={state.stampEmoji} 
          className="inset-x-0 mx-auto top-[clamp(118px,38.4cqw,146px)]" 
          onClick={!isPreview && onOpenQuickPicker ? () => onOpenQuickPicker('stamp') : undefined}
        />
      </div>

      {/* Labels added as real text for crisp rendering */}
      <div className="absolute z-30 top-[54.5%] left-[17%] font-['Instrument_Serif',serif] text-[4.44cqw] leading-[5.33cqw] antialiased text-[#141413] font-normal tracking-wide" style={{ textShadow: '0 1px 0 rgba(255, 255, 255, 0.55)' }}>To:</div>
      <div className="absolute z-30 bottom-[13.3%] left-[39.25%] font-['Instrument_Serif',serif] text-[4.44cqw] leading-[5.33cqw] antialiased text-[#141413] font-normal tracking-wide" style={{ textShadow: '0 1px 0 rgba(255, 255, 255, 0.55)' }}>From:</div>

      <div 
        className={`absolute z-30 top-[54.0%] left-[24%] font-['Syne_Tactile',cursive] text-[4.44cqw] leading-[5.33cqw] text-[#141413] tracking-normal rounded px-1 -ml-1 outline-none min-w-[50px] truncate max-w-[55%] block antialiased ${isPreview ? '' : 'cursor-pointer'}`}
        style={{ textShadow: '0 1px 0 rgba(255, 255, 255, 0.55)' }}
        onClick={() => !isPreview && onOpenEditMessage?.()}
      >
        {state.to}
      </div>

      <div 
        className={`absolute z-30 top-[60.5%] left-[17%] right-[16%] max-h-[24%] overflow-hidden font-['Source_Serif_4','Source_Serif_Pro',serif] text-[3.45cqw] leading-[4.55cqw] text-[#141413] font-normal tracking-normal text-left rounded p-1 -ml-1 outline-none min-w-[50px] min-h-[20px] break-words whitespace-pre-wrap antialiased group ${isPreview ? '' : 'cursor-pointer hover:bg-black/5'}`}
        style={{ textShadow: '0 0.75px 0 rgba(255, 255, 255, 0.42)' }}
        onClick={() => !isPreview && onOpenEditMessage?.()}
      >
        {state.message || (!isPreview ? (
          <span className="opacity-75 group-hover:opacity-100 transition-opacity duration-300">
            Write your message...
          </span>
        ) : null)}
      </div>

      <div 
        className={`absolute z-30 bottom-[13.5%] left-[50.25%] font-['Syne_Tactile',cursive] text-[4.44cqw] leading-[5.33cqw] text-[#141413] tracking-normal rounded px-1 -ml-1 outline-none min-w-[50px] truncate max-w-[40%] block antialiased ${isPreview ? '' : 'cursor-pointer'}`}
        style={{ textShadow: '0 1px 0 rgba(255, 255, 255, 0.55)' }}
        onClick={() => !isPreview && onOpenEditMessage?.()}
      >
        {state.from}
      </div>

      <div className="absolute z-50 pointer-events-auto bottom-[6%] right-[6%]">
        {onOpenEditMessage && <TertiaryLiquidGlassButton onClick={onOpenEditMessage} isEditing={isEditing} />}
      </div>

      {/* Equipped Sticker on back */}
      {state?.stickers?.filter(s => s.side === 'back').map(sticker => ( <DraggableSticker key={sticker.id} stickerData={sticker} isPreview={isPreview} /> ))}
      
    </div>
  );
}
