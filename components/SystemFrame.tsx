import React from 'react';

interface SystemFrameProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export default function SystemFrame({ children, title, className = "" }: SystemFrameProps) {
  return (
    <div className={`relative p-1 system-clip-path system-border-glow system-glass ${className}`}>
      {/* Corner Accents - Glowing Technical Intersections */}
      <div className="absolute top-0 left-0 w-12 h-12 z-20">
        <div className="absolute top-0 left-0 w-full h-[3px] bg-system-cyan shadow-[0_0_10px_var(--system-cyan)]" />
        <div className="absolute top-0 left-0 h-full w-[3px] bg-system-cyan shadow-[0_0_10px_var(--system-cyan)]" />
        <div className="absolute top-0 left-0 w-4 h-4 bg-system-cyan blur-[4px]" />
      </div>
      <div className="absolute top-0 right-0 w-12 h-12 z-20">
        <div className="absolute top-0 right-0 w-full h-[3px] bg-system-cyan shadow-[0_0_10px_var(--system-cyan)]" />
        <div className="absolute top-0 right-0 h-full w-[3px] bg-system-cyan shadow-[0_0_10px_var(--system-cyan)]" />
        <div className="absolute top-0 right-0 w-4 h-4 bg-system-cyan blur-[4px]" />
      </div>
      <div className="absolute bottom-0 left-0 w-12 h-12 z-20">
        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-system-cyan shadow-[0_0_10px_var(--system-cyan)]" />
        <div className="absolute bottom-0 left-0 h-full w-[3px] bg-system-cyan shadow-[0_0_10px_var(--system-cyan)]" />
        <div className="absolute bottom-0 left-0 w-4 h-4 bg-system-cyan blur-[4px]" />
      </div>
      <div className="absolute bottom-0 right-0 w-12 h-12 z-20">
        <div className="absolute bottom-0 right-0 w-full h-[3px] bg-system-cyan shadow-[0_0_10px_var(--system-cyan)]" />
        <div className="absolute bottom-0 right-0 h-full w-[3px] bg-system-cyan shadow-[0_0_10px_var(--system-cyan)]" />
        <div className="absolute bottom-0 right-0 w-4 h-4 bg-system-cyan blur-[4px]" />
      </div>

      {/* Header Readout */}
      {title && (
        <div className="absolute -top-[1.2rem] left-10 flex items-center gap-2">
          <div className="px-4 py-1 bg-system-blue/80 border border-system-cyan text-[10px] font-black tracking-widest text-white uppercase italic backdrop-blur-md">
            {title}
          </div>
          <div className="w-10 h-[2px] bg-system-cyan shadow-[0_0_5px_var(--system-cyan)]" />
          <div className="w-2 h-2 bg-system-cyan rotate-45" />
        </div>
      )}

      {/* Content Area */}
      <div className="relative z-10 p-10 sm:p-16">
        {/* Subtle Internal Grid for the window */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,247,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,247,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

        {children}
      </div>

      {/* HUD Scanning Pulse - Internal */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="w-full h-1/3 bg-gradient-to-b from-transparent via-system-cyan/20 to-transparent animate-scan" />
      </div>
    </div>
  );
}
