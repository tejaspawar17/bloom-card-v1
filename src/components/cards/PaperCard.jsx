import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useCard } from '@/context/CardContext';
import { FlowerInfoPill } from '@/components/card/FlowerInfoPill';
import { EmojiStamp } from '@/components/card/EmojiStamp';
import { PolaroidFrame } from '@/components/card/PolaroidFrame';
import TertiaryLiquidGlassButton from '@/components/ui/TertiaryLiquidGlassButton';
import { Check, ArrowsClockwise, X } from '@phosphor-icons/react';
import { STICKERS } from '@/data/cardData';
import { DraggableSticker } from '@/components/card/DraggableSticker';

export function PaperCardBack({ onOpenEditMessage, onOpenQuickPicker, isPreview = false, holoTilt = null }) {
  const { state, dispatch } = useCard();
  const [currentDate, setCurrentDate] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const hasTilt = Boolean(holoTilt);
  const tiltX = hasTilt ? Math.max(-0.6, Math.min(0.6, holoTilt.x || 0)) : 0;
  const tiltY = hasTilt ? Math.max(-0.6, Math.min(0.6, holoTilt.y || 0)) : 0;
  const glareX = 50 + tiltX * 85;
  const glareY = 50 + tiltY * 85;
  const tiltIntensity = Math.min(1, Math.hypot(tiltX, tiltY) * 1.5);

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const dateFormatted = now.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
      const timeFormatted = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
      setCurrentDate(dateFormatted);
      setCurrentTime(timeFormatted);
    };

    updateDateTime();

    // If this card has a frozen timestamp from being shared or saved, keep it locked
    if (state.date && state.time) {
      return;
    }

    // Check every 10 seconds to catch minute and date rollover accurately without lag
    const timer = setInterval(updateDateTime, 10000);
    return () => clearInterval(timer);
  }, [state.date, state.time]);

  const getBackImageSrc = () => {
    if (state.selectedBackImage === 'none') return null;
    if (state.selectedBackImage === 'portrait') return '/assets/polaroid-defaults/image2.png';
    if (state.selectedBackImage === 'landscape') return '/assets/polaroid-defaults/image1.png';
    return state.selectedBackImage;
  };

  const backImageSrc = getBackImageSrc();
  const displayDate = state.date || currentDate;
  const monthMatch = displayDate.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/i);
  const yearMatch = displayDate.match(/\b(\d{4})\b/);
  const postmarkYear = yearMatch ? yearMatch[1] : String(new Date().getFullYear());
  const polaroidCaption = monthMatch ? `${monthMatch[1].toUpperCase()} '${postmarkYear.slice(-2)}` : '';

  return (
    <div 
      onContextMenu={(e) => e.preventDefault()} 
      className="relative w-full h-full aspect-[688/960] rounded-none overflow-hidden shadow-2xl select-none no-callout bg-[#E5E1D6] @container" 
      style={{ containerType: "inline-size" }}
    >
      {/* Anchored Title Pill Layer */}
      <div className="absolute inset-0 pointer-events-none z-50 overflow-visible">
        <FlowerInfoPill variant="back" />
      </div>
      <img
        src="/assets/bloom/paper_back_blank_labels.png"
        alt="Paper Card Back"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none no-callout"

        draggable={false}
      />

      <div className="absolute inset-0 pointer-events-none translate-y-[clamp(10px,2.8%,15px)] z-10">
        {state.selectedBackImage && state.selectedBackImage !== 'none' && backImageSrc && (
          <PolaroidFrame 
            imageSrc={backImageSrc} 
            showWashiTape={true}
            caption={polaroidCaption}
            onClick={!isPreview && onOpenQuickPicker ? () => onOpenQuickPicker('polaroid') : undefined}
          />
        )}
        {/* Faint Postal Cancellation Mark */}
        <svg
          viewBox="0 0 220 70"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="absolute top-[clamp(112px,36.5cqw,140px)] left-[18%] w-[52%] h-[clamp(44px,15cqw,58px)] z-[5] opacity-[0.14] pointer-events-none select-none -rotate-[6deg]"
        >
          <circle cx="38" cy="35" r="26" stroke="#2A241E" strokeWidth="1.4" />
          <circle cx="38" cy="35" r="20.5" stroke="#2A241E" strokeWidth="0.8" />
          <text x="38" y="29" textAnchor="middle" fill="#2A241E" fontSize="6.5" fontFamily="Instrument Serif, Georgia, serif" letterSpacing="1.4">BLOOM</text>
          <text x="38" y="38.5" textAnchor="middle" fill="#2A241E" fontSize="6.2" fontFamily="Inter, sans-serif" fontWeight="600" letterSpacing="1.2">POST</text>
          <text x="38" y="47" textAnchor="middle" fill="#2A241E" fontSize="5.8" fontFamily="Inter, sans-serif" letterSpacing="0.8">{postmarkYear}</text>
          <path d="M70 21 C88 15, 106 27, 124 21 C142 15, 160 27, 178 21 C194 15, 206 24, 216 21" stroke="#2A241E" strokeWidth="1.15" strokeLinecap="round" />
          <path d="M70 30.5 C88 24.5, 106 36.5, 124 30.5 C142 24.5, 160 36.5, 178 30.5 C194 24.5, 206 33.5, 216 30.5" stroke="#2A241E" strokeWidth="1.15" strokeLinecap="round" />
          <path d="M70 40 C88 34, 106 46, 124 40 C142 34, 160 46, 178 40 C194 34, 206 43, 216 40" stroke="#2A241E" strokeWidth="1.15" strokeLinecap="round" />
          <path d="M70 49.5 C88 43.5, 106 55.5, 124 49.5 C142 43.5, 160 55.5, 178 49.5 C194 43.5, 206 52.5, 216 49.5" stroke="#2A241E" strokeWidth="1.15" strokeLinecap="round" />
        </svg>
        <EmojiStamp 
          emoji={state.stampEmoji} 
          className="inset-x-0 mx-auto top-[clamp(118px,38.4cqw,146px)]" 
          onClick={!isPreview && onOpenQuickPicker ? () => onOpenQuickPicker('stamp') : undefined}
        />
      </div>

      {/* Soft Warm Matte Sunlight Roll (active only during tilt preview / reveal) */}
      {hasTilt && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none mix-blend-soft-light z-[15]"
          style={{
            opacity: 0.20 + tiltIntensity * 0.18,
            background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 248, 232, 0.78) 0%, rgba(255, 240, 210, 0.22) 44%, transparent 76%)`,
          }}
        />
      )}      
      
      
        {/* Labels added as real text for crisp rendering */}
        <div className="absolute z-30 top-[50.4%] left-[23.5%] font-['Instrument_Serif',serif] text-[4.44cqw] leading-[5.33cqw] antialiased text-[#1F1C18] font-normal tracking-wide">To:</div>
        <div className="absolute z-30 bottom-[14.3%] left-[44%] font-['Instrument_Serif',serif] text-[4.44cqw] leading-[5.33cqw] antialiased text-[#1F1C18] font-normal tracking-wide">From:</div>
        <div className="absolute z-30 bottom-[4.3%] left-[4%] font-['Instrument_Serif',serif] text-[4.2cqw] leading-[5.2cqw] antialiased text-[#1F1C18] font-normal tracking-wide">Date :</div>
        <div className="absolute z-30 bottom-[4.3%] left-[53%] font-['Instrument_Serif',serif] text-[4.2cqw] leading-[5.2cqw] antialiased text-[#1F1C18] font-normal tracking-wide">Time :</div>

        <div 
        className={"absolute z-30 top-[49.9%] left-[30.8%] font-['Instrument_Serif',serif] italic text-[4.7cqw] leading-[5.4cqw] text-[#1F1C18] tracking-normal rounded px-1 -ml-1 outline-none min-w-[50px] truncate max-w-[55%] block antialiased " + (isEditing ? 'ring-1 ring-black/10 cursor-text' : (isPreview ? '' : 'cursor-pointer'))}
        onClick={() => !isPreview && !isEditing && onOpenEditMessage?.()}
        contentEditable={isEditing}
        suppressContentEditableWarning={true}
        onBlur={(e) => dispatch({ type: 'SET_TO', payload: e.currentTarget.textContent })}
      >
        {state.to}
      </div>

      <div 
        className={"absolute z-30 top-[58%] left-[23.5%] right-[12.8%] max-h-[25%] overflow-hidden font-['Source_Serif_4','Source_Serif_Pro',serif] text-[3.45cqw] leading-[4.55cqw] text-[#1F1C18] font-normal tracking-normal text-left rounded p-1 -ml-1 outline-none min-w-[50px] min-h-[20px] break-words whitespace-pre-wrap antialiased group " + (isEditing ? 'bg-black/5 ring-1 ring-black/10 cursor-text' : (isPreview ? '' : 'cursor-pointer hover:bg-black/5'))}
        onClick={() => !isPreview && !isEditing && onOpenEditMessage?.()}
        contentEditable={isEditing}
        suppressContentEditableWarning={true}
        onBlur={(e) => dispatch({ type: 'SET_MESSAGE', payload: e.currentTarget.textContent })}
      >
        {state.message || (!isPreview && !isEditing ? (
          <span className="opacity-75 group-hover:opacity-100 transition-opacity duration-300">
            Write your message...
          </span>
        ) : null)}
      </div>

      <div 
        className={"absolute z-30 bottom-[14.5%] left-[56.2%] font-['Instrument_Serif',serif] italic text-[4.7cqw] leading-[5.4cqw] text-[#1F1C18] tracking-normal rounded px-1 -ml-1 outline-none min-w-[50px] truncate max-w-[40%] block antialiased " + (isEditing ? 'ring-1 ring-black/10 cursor-text' : (isPreview ? '' : 'cursor-pointer'))}
        onClick={() => !isPreview && !isEditing && onOpenEditMessage?.()}
        contentEditable={isEditing}
        suppressContentEditableWarning={true}
        onBlur={(e) => dispatch({ type: 'SET_FROM', payload: e.currentTarget.textContent })}
      >
        {state.from}
      </div>

      <div className={`absolute z-30 bottom-[4.3%] left-[13.2%] font-['Instrument_Serif',serif] text-[4.2cqw] leading-[5.2cqw] antialiased text-[#1F1C18] font-normal tracking-wide rounded px-1 -ml-1 text-left w-auto whitespace-nowrap ${isPreview ? '' : 'cursor-pointer'}`}
         onClick={() => !isPreview && !isEditing && onOpenEditMessage?.()}>
        {state.date || currentDate}
      </div>

      <div className={`absolute z-30 bottom-[4.3%] left-[62.8%] font-['Instrument_Serif',serif] text-[4.2cqw] leading-[5.2cqw] antialiased text-[#1F1C18] font-normal tracking-wide rounded px-1 -ml-1 text-left w-auto whitespace-nowrap ${isPreview ? '' : 'cursor-pointer'}`}
         onClick={() => !isPreview && !isEditing && onOpenEditMessage?.()}>
        {state.time || currentTime}
      </div>

      <div className="absolute z-50 pointer-events-auto bottom-[9.5%] right-[2.5%]">
        {onOpenEditMessage && <TertiaryLiquidGlassButton onClick={onOpenEditMessage} isEditing={isEditing} />}
      </div>

      {state?.stickers?.filter(s => s.side === 'back').map(sticker => (
        <DraggableSticker key={sticker.id} stickerData={sticker} isPreview={isPreview} />
      ))}
    </div>
  );
}


