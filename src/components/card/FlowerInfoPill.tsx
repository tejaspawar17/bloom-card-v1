import React from 'react';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import { useCard } from '@/context/CardContext';

export function FlowerInfoPill({ variant }: { variant?: 'front' | 'back' }) {
  const { state, flower } = useCard() as any;

  if (state.cardType === 'pokemon') return null;

  // Use the passed variant or fallback to activeSide for backward compatibility
  const side = variant || state.activeSide;
  const text = side === 'front' ? flower?.name : flower?.meaning;
  const isPaper = state.cardType === 'paper';

  const sideEdge = isPaper ? 'rgba(220, 212, 198, 0.85)' : 'rgba(208, 214, 222, 0.85)';
  const outerRing = isPaper ? 'rgba(244, 238, 226, 0.78)' : 'rgba(232, 238, 244, 0.82)';

  return (
    <div
      title={text}
      style={{
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        boxShadow: `0 0 0 0.5px ${outerRing}, 0 6px 14px 0 rgba(0, 0, 0, 0.14)`,
      }}
      className={clsx(
        'absolute top-[clamp(20px,5.2%,28px)] inset-x-0 mx-auto flex items-center justify-center select-none overflow-hidden z-50 pointer-events-auto antialiased rounded-[62.5rem]',
        side === 'back'
          ? 'w-[clamp(240px,80%,304px)] max-w-[90%] h-[clamp(19px,5.8cqw,22px)]'
          : 'w-fit min-w-[86px] px-[clamp(10px,3.5cqw,16px)] h-[clamp(19px,5.8cqw,22px)]'
      )}
    >
      {/* Flat light frosted-glass surface (Framer simplicity + stock-matched tint) */}
      <div
        className="absolute inset-0 rounded-[62.5rem]"
        style={{
          backgroundColor: isPaper ? 'rgba(242, 239, 233, 0.58)' : 'rgba(235, 238, 242, 0.56)',
          backdropFilter: 'blur(10px) saturate(115%)',
          WebkitBackdropFilter: 'blur(10px) saturate(115%)',
        }}
      />

      {/* Inner sculpted glass bevels & stock-tuned side edge stops */}
      <div
        className="absolute inset-0 rounded-[62.5rem] pointer-events-none"
        style={{
          boxShadow: [
            'inset 0 1px 0.5px 0 rgba(255, 255, 255, 0.95)',
            'inset 0 -1px 0.5px 0 rgba(255, 255, 255, 0.45)',
            'inset 0 4px 8px -2px rgba(255, 255, 255, 0.55)',
            'inset 0 -3px 6px -2px rgba(24, 24, 24, 0.22)',
            `1.25px 0 0 -0.75px ${sideEdge}`,
            `-1.25px 0 0 -0.75px ${sideEdge}`,
          ].join(', '),
        }}
      />

      {side === 'back' ? (
        <motion.span
          key={`back-${text}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="relative z-10 font-['Instrument_Serif','Playfair_Display','Times_New_Roman',serif] font-normal tracking-wide px-2.5 pt-[0.5px] truncate text-center antialiased w-full text-[clamp(12px,4cqw,15px)] leading-[clamp(15px,5cqw,20px)] text-[#111111]"
        >
          {text}
        </motion.span>
      ) : (
        <motion.span
          key={`front-${text}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="relative z-10 flex items-center justify-center gap-[clamp(5px,1.8cqw,8px)] w-full px-1 antialiased"
        >
          <span
            aria-hidden="true"
            className="w-[3px] h-[3px] rounded-full shrink-0 bg-[#111111]/45"
          />
          <span className="font-['Instrument_Serif','Playfair_Display','Times_New_Roman',serif] font-normal tracking-wide pt-[0.5px] truncate text-center text-[clamp(12px,4cqw,15px)] leading-[clamp(15px,5cqw,20px)] text-[#111111]">
            {text}
          </span>
          <span
            aria-hidden="true"
            className="w-[3px] h-[3px] rounded-full shrink-0 bg-[#111111]/45"
          />
        </motion.span>
      )}
    </div>
  );
}
