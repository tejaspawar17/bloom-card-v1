import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PostageStampNote } from '@/components/bloom/overlays/PostageStampNote';
import { FlowerInfoPill } from '@/components/card/FlowerInfoPill';
import { DraggableSticker } from '@/components/card/DraggableSticker';
import { useCard } from '@/context/CardContext';
import CardParticleReveal from '@/components/cards/CardParticleReveal';

export function PaperCardFront({
  state: propState,
  flower: propFlower,
  onOpenEditTitle,
  onOpenQuickPicker,
  isPreview = false,
  holoTilt = null,
  artworkRevealPhase = null,
  artworkRevealRunId = 0,
}: any) {
  const cardContext = useCard();
  const state = propState || cardContext?.state;
  const flower = propFlower || cardContext?.flower;
  const selectedFlower = flower || { name: 'Blue Hydrangea', image: '/assets/flower-illustrations/hydrangea.png' };

  const hasTilt = Boolean(holoTilt);
  const tiltX = hasTilt ? Math.max(-0.6, Math.min(0.6, holoTilt.x || 0)) : 0;
  const tiltY = hasTilt ? Math.max(-0.6, Math.min(0.6, holoTilt.y || 0)) : 0;
  const glareX = 50 + tiltX * 85;
  const glareY = 50 + tiltY * 85;
  const tiltIntensity = Math.min(1, Math.hypot(tiltX, tiltY) * 1.5);

  return (
    <div 
      onContextMenu={(e) => e.preventDefault()} 
      className="relative bg-[#E5E1D6] shadow-2xl aspect-[688/960] w-full h-full rounded-none overflow-hidden select-none no-callout @container" 
      style={{ containerType: "inline-size" }}
    >
      {/* Authentic Textured Paper Front Base */}
      <img
        src="/assets/bloom/paper_front.png"
        alt="Paper Card Front"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none no-callout"
        style={{
          transform: 'translate3d(0, 0, 0)',
          WebkitTransform: 'translate3d(0, 0, 0)',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
        draggable={false}
        decoding="async"
        loading="eager"
      />
      <div 
        onClick={!isPreview && onOpenQuickPicker ? () => onOpenQuickPicker('frontArtwork') : undefined}
        className={`absolute inset-[clamp(10px,3.3cqw,12px)] overflow-hidden rounded-none ${!isPreview && onOpenQuickPicker ? 'cursor-pointer lg:cursor-default' : ''}`}
        style={{
          transform: 'translate3d(0, 0, 0)',
          WebkitTransform: 'translate3d(0, 0, 0)',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      >
        {/* Pure-Opacity Crossfade Artwork Container (180ms) */}
        <div
          className="absolute inset-0 w-full h-full overflow-hidden isolate"
          style={{ 
            isolation: 'isolate', 
            contain: 'paint layout',
            transform: 'translate3d(0, 0, 0)',
            WebkitTransform: 'translate3d(0, 0, 0)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <AnimatePresence initial={false}>
            <motion.img 
              key={selectedFlower.image}
              src={selectedFlower.image} 
              alt={selectedFlower.name} 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none no-callout" 
              style={{
                transform: 'translate3d(0, 0, 0)',
                WebkitTransform: 'translate3d(0, 0, 0)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
              draggable={false}
              decoding="async"
              loading="eager"
            />
          </AnimatePresence>
        </div>

        {/* 50%-Gray High-Pass Cotton & Linen Paper Bump (zero color/saturation loss, print-export safe) */}
        <img
          src="/assets/bloom/paper_grain_bump.png?v=3"
          alt=""
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[107%] h-[105%] max-w-none object-cover pointer-events-none select-none no-callout mix-blend-overlay opacity-[0.58] z-[5]"
          draggable={false}
        />

        {/* Opt-in fractal noise ASCII dissolve over #000000 + grid (covers flower, paper texture, & title card) */}
        {artworkRevealPhase !== null && (
          <CardParticleReveal
            phase={artworkRevealPhase}
            runId={artworkRevealRunId}
            artworkSrc={selectedFlower.image}
            durationMs={1550}
            style={{ zIndex: 25 }}
          />
        )}

        {/* Soft Warm Matte Sunlight Roll (active only during tilt preview / reveal) */}
        {hasTilt && (
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none mix-blend-soft-light z-[7]"
            style={{
              opacity: 0.20 + tiltIntensity * 0.18,
              background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 248, 232, 0.78) 0%, rgba(255, 240, 210, 0.22) 44%, transparent 76%)`,
            }}
          />
        )}

        {/* Bottom Stamp Overlay */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-[clamp(7px,2.7cqw,10px)] inset-x-0 flex justify-center z-20 antialiased pointer-events-auto"
          style={{ WebkitFontSmoothing: 'antialiased', MozOsxFontSmoothing: 'grayscale' }}
        >
          <PostageStampNote
            message={state?.subject ?? ''}
            recipient={state?.to || 'Aayush'}
            onEdit={onOpenEditTitle}
            isPreview={isPreview}
          />
        </div>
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

      {state?.stickers?.filter(s => s.side === 'front').map(sticker => (
        <DraggableSticker key={sticker.id} stickerData={sticker} isPreview={isPreview} />
      ))}
    </div>
  );
}
