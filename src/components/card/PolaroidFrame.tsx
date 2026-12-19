import React from 'react';

interface PolaroidFrameProps {
  imageSrc: string;
  className?: string;
  style?: React.CSSProperties;
  onClick?: (e: React.MouseEvent) => void;
  showWashiTape?: boolean;
  caption?: string;
}

export function PolaroidFrame({
  imageSrc,
  className = '',
  style,
  onClick,
  showWashiTape = false,
  caption = '',
}: PolaroidFrameProps) {
  if (!imageSrc) return null;

  return (
    <div 
      onClick={onClick ? (e) => { e.stopPropagation(); onClick(e); } : undefined}
      className={`w-[clamp(100px,38.4cqw,146px)] h-[clamp(115px,44.2cqw,168px)] bg-[#F8F8F5] pt-[clamp(5.5px,2.2cqw,8.5px)] px-[clamp(5.5px,2.2cqw,8.5px)] pb-[clamp(16px,6.8cqw,26px)] rounded-[1px] absolute top-[clamp(28px,10.5cqw,50px)] right-[clamp(14px,5.8cqw,22px)] rotate-[-4.8deg] z-10 overflow-visible ${onClick ? 'pointer-events-auto cursor-pointer active:scale-[0.97]' : 'pointer-events-none'} flex flex-col select-none ${className}`}
      style={{ 
        boxShadow: '1px 1px 2px 0 rgba(0, 0, 0, 0.35)',
        ...style 
      }}
    >
      {/* Optional Translucent Washi Tape Strip (Paper back only) */}
      {showWashiTape && (
        <div
          aria-hidden="true"
          className="absolute -top-[clamp(7px,2.5cqw,10px)] left-1/2 -translate-x-1/2 w-[44%] h-[clamp(13px,4.5cqw,18px)] rotate-[3.2deg] z-30 pointer-events-none border-y border-black/[0.06]"
          style={{
            background:
              'linear-gradient(90deg, rgba(235,227,208,0.74) 0%, rgba(246,240,226,0.86) 50%, rgba(232,223,202,0.74) 100%)',
            boxShadow: '0 1px 2px rgba(40,30,15,0.14)',
            clipPath:
              'polygon(2% 0%, 98% 0%, 100% 25%, 98% 55%, 100% 85%, 97% 100%, 3% 100%, 0% 78%, 2% 45%, 0% 18%)',
          }}
        />
      )}
      {/* Paper texture overlay on the frame (procedural SVG fractal noise) */}
      <div 
        className="absolute inset-0 pointer-events-none z-20 rounded-[1px]"
        style={{
          backgroundImage: 'url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuOSIgbnVtT2N0YXZlcz0iNCIgLz48ZmVDb2xvck1hdHJpeCB0eXBlPSJzYXR1cmF0ZSIgdmFsdWVzPSIwIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgb3BhY2l0eT0iMC4wMyIvPjwvc3ZnPg==")',
          opacity: 0.5
        }}
      />

      {/* Recessed Inner Photo Well */}
      <div className="w-full h-full overflow-hidden relative bg-[#e8e8e8] z-10">
        <img 
          src={imageSrc} 
          alt="Polaroid Memory" 
          className="w-full h-full object-cover block pointer-events-none select-none no-callout" 
          draggable={false}
        />

        {/* Film grain layer (procedural SVG turbulence noise) */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=")',
            backgroundSize: '180px 180px',
            opacity: 0.12
          }}
        />

        {/* Light leak overlay (warm amber + soft blue, screen blend mode) */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 20% 30%, rgba(255,200,150,0.2) 0%, transparent 45%), radial-gradient(circle at 80% 70%, rgba(150,180,255,0.15) 0%, transparent 45%)',
            mixBlendMode: 'screen'
          }}
        />

        {/* Vignette overlay */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.25) 100%)'
          }}
        />

        {/* Subtle inner edge bevel */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_1px_2px_rgba(0,0,0,0.2)] border border-black/5" />
      </div>

      {/* Optional Bottom-Chin Micro-Stamp Caption */}
      {caption && (
        <span className="absolute bottom-[clamp(2.5px,1.1cqw,5px)] inset-x-[clamp(6px,2.2cqw,9px)] z-30 text-center font-['Instrument_Serif',serif] italic text-[clamp(8px,2.5cqw,11px)] leading-none text-[#5E574D]/80 tracking-[0.03em] truncate pointer-events-none select-none">
          {caption}
        </span>
      )}
    </div>
  );
}
