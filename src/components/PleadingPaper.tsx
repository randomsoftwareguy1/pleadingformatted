import React, { useEffect, useRef, useState } from 'react';

interface PleadingPaperProps {
  children: React.ReactNode;
  lineCount?: number;
  fontFamily?: string;
  fontSize?: number;
  footerText?: string;
}

export function PleadingPaper({
  children,
  lineCount = 28,
  fontFamily = 'Times New Roman, serif',
  fontSize = 12,
  footerText = '',
}: PleadingPaperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [totalLines, setTotalLines] = useState(28);

  useEffect(() => {
    const updateLines = () => {
      if (containerRef.current) {
        const contentHeight = containerRef.current.scrollHeight;
        // Calculate total lines based on content height (32px per line)
        // Add a few extra lines for padding
        const calculatedLines = Math.max(28, Math.ceil(contentHeight / 32));
        setTotalLines(calculatedLines);
      }
    };

    updateLines();
    const observer = new ResizeObserver(updateLines);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [children]);

  return (
    <div 
      className="relative bg-white shadow-xl mx-auto my-8 overflow-hidden flex flex-col"
      style={{ 
        width: '8.5in', 
        minHeight: '11in',
        fontFamily,
        fontSize: `${fontSize}pt`,
        lineHeight: '24pt', 
      }}
    >
      {/* Pleading Paper Vertical Lines - Adjusted closer to margins */}
      <div className="absolute top-0 bottom-0 left-[0.6in] w-[0.05in] border-l-2 border-r-2 border-double border-slate-400 z-0 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-[0.4in] w-px border-l border-slate-400 z-0 pointer-events-none" />

      {/* Line Numbers (Continuous) */}
      <div className="absolute top-[0.5in] left-0 bottom-[0.5in] z-0 pointer-events-none overflow-hidden">
        <div 
          className="w-[0.5in] text-right text-slate-400 select-none flex flex-col"
          style={{ fontSize: `${fontSize}pt`, lineHeight: '24pt' }}
        >
          {Array.from({ length: totalLines }).map((_, i) => (
            <div key={i} className="pr-2 h-[24pt] flex items-center justify-end">
              {i + 1}
            </div>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div 
        ref={containerRef}
        className="relative z-10 pt-[0.5in] pb-[1in] pl-[0.8in] pr-[0.6in] flex-1 outline-none"
      >
        {children}
      </div>

      {/* Document Footer */}
      {footerText && (
        <div className="absolute bottom-[0.3in] left-[0.8in] right-[0.6in] flex justify-between items-end text-slate-500 text-xs pb-1 border-t border-slate-300 pt-1 z-10 bg-white">
          <span className="truncate pr-4 font-semibold">{footerText}</span>
          <span>Page 1</span>
        </div>
      )}
    </div>
  );
}
