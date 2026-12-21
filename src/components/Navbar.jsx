import React from 'react';
import clsx from 'clsx';

// We soften the harsh Figma alphas for the glass effect to match the actual visual rendering
const GLASS_SHADOW = "0px 8px 15px 0px rgba(0, 0, 0, 0.1), 0px 0px 0px 0.5px rgba(166, 166, 166, 0.25), inset 0px 40px 30px -40px rgba(230, 230, 230, 0.06), inset 0px -40px 10px -40px rgba(26, 26, 26, 0.8)";

function NavTab({ children, isActive, onClick }) {
  return (
    <div className="group relative flex items-center justify-center w-[84px] h-[49px] xl:w-[86px] xl:h-[50px] 2xl:w-[90px] 2xl:h-[54px]">
      {/* The Glowing Gradient Background */}
      <div
        className={clsx(
          "absolute -inset-x-2 -inset-y-1.5 z-0 rounded-[500px] blur-[10px] pointer-events-none transition-opacity duration-300",
          isActive ? "opacity-95" : "opacity-40 group-hover:opacity-65"
        )}
        style={{ background: "radial-gradient(ellipse at center, rgba(134, 183, 90, 0.90) 0%, rgba(113, 157, 83, 0.65) 45%, rgba(79, 121, 62, 0.35) 75%, transparent 100%)" }}
      ></div>
      
      {/* The Glass Button */}
      <button
        type="button"
        onClick={onClick}
        className="relative z-10 w-[74px] h-[41px] xl:w-[74px] xl:h-[42px] 2xl:w-[76px] 2xl:h-[44px] rounded-[1000px] flex items-center justify-center cursor-pointer select-none transition-transform duration-150 ease-out outline-none active:scale-95"
        style={{
          background: "rgba(14, 14, 14, 0.8)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow: GLASS_SHADOW
        }}
      >
        <span 
          className={clsx(
            "font-sans font-medium text-[13.5px] 2xl:text-[14px] leading-[18px] tracking-[-0.01em] transition-colors",
            // #A3A3A3 gives a safe ~7:1 contrast ratio against the dark background to comfortably pass WCAG 4.5:1
            isActive ? "text-[#FFFFFF]" : "text-[#A3A3A3]"
          )}
        >
          {children}
        </span>
      </button>
    </div>
  );
}

function BloomTab({ children, onClick }) {
  return (
    <div className="relative flex items-center justify-center w-[126px] h-[57px] xl:w-[130px] xl:h-[60px] 2xl:w-[136px] 2xl:h-[63px]">
      {/* The Glowing Gradient Background */}
      <div className="absolute -inset-x-2.5 -inset-y-2 z-0 rounded-[500px] blur-[12px] pointer-events-none opacity-90" style={{ background: "radial-gradient(ellipse at center, rgba(134, 183, 90, 0.95) 0%, rgba(113, 157, 83, 0.70) 45%, rgba(79, 121, 62, 0.40) 75%, transparent 100%)" }}></div>
      
      {/* The Glass Button */}
      <button
        type="button"
        onClick={onClick}
        className="relative z-10 w-[114px] h-[46px] xl:w-[116px] xl:h-[48px] 2xl:w-[120px] 2xl:h-[50px] rounded-[1000px] flex flex-row items-center justify-center cursor-pointer select-none transition-transform duration-150 ease-out outline-none active:scale-95"
        style={{
          background: "rgba(14, 14, 14, 0.8)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow: GLASS_SHADOW
        }}
      >
        {children}
      </button>
    </div>
  );
}

export default function Navbar({ activeTab = 'design', onTabChange }) {
  return (
    <header role="banner" className="relative w-full pt-[2px] flex items-center justify-center z-30 select-none overflow-visible">
      
      <nav role="tablist" aria-label="Navigation Tabs" className="relative flex flex-row items-center justify-center gap-[4px] sm:gap-[6px] w-full">
        
        {/* Menu Divider Line (exactly the width of the layout) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-full max-w-[1440px] px-3 xl:px-8 h-[4px] -translate-y-1/2 z-0 pointer-events-none">
          <div className="w-full h-full rounded-[24px] blur-[8px] pointer-events-none figma-aura-gradient opacity-75"></div>
        </div>

        <div className="relative z-10 flex flex-row items-center gap-[4px] sm:gap-[6px]">
          <NavTab isActive={activeTab === 'about'} onClick={() => onTabChange('about')}>
            About
          </NavTab>

          <BloomTab onClick={() => onTabChange('design')}>
            <div className="flex flex-row items-baseline gap-[2px]">
               <span className="font-serif italic text-[22px] 2xl:text-[23px] tracking-[-0.05em] text-white leading-none">
                 Bloom
               </span>
               <span className="font-sans text-[12.5px] 2xl:text-[13px] tracking-[-0.05em] text-white leading-none">
                 Ver. 1.1
               </span>
            </div>
          </BloomTab>

          <NavTab isActive={activeTab === 'design'} onClick={() => onTabChange('design')}>
            Design
          </NavTab>
        </div>
      </nav>

    </header>
  );
}
