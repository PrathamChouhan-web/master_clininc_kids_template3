/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  title: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ before, after, title }) => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(position, 0), 100));
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-4xl mx-auto px-4">
      <h3 className="font-headline text-3xl font-black text-on-surface">{title}</h3>
      <div 
        className="relative w-full aspect-[16/9] rounded-xl overflow-hidden cursor-ew-resize sticker-shadow comic-border bg-white p-2"
        onMouseMove={handleMove}
        onTouchMove={handleMove}
      >
        <div className="relative w-full h-full rounded-lg overflow-hidden">
          {/* After Image */}
          <img 
            src={after} 
            alt="After" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          
          {/* Before Image (Clipped) */}
          <div 
            className="absolute inset-0 w-full h-full overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            <img 
              src={before} 
              alt="Before" 
              className="absolute inset-0 w-full h-full object-cover"
              style={{ width: `${100 / (sliderPos / 100)}%` }}
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute inset-y-0 w-1.5 bg-on-surface flex items-center justify-center"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="w-12 h-12 bg-white rounded-full comic-border sticker-shadow-sm flex items-center justify-center">
              <div className="flex gap-1">
                <div className="w-1.5 h-4 bg-primary rounded-full" />
                <div className="w-1.5 h-4 bg-secondary rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute bottom-6 left-6 bg-white comic-border px-4 py-1.5 rounded-full text-sm font-black uppercase tracking-widest text-on-surface">Before</div>
        <div className="absolute bottom-6 right-6 bg-white comic-border px-4 py-1.5 rounded-full text-sm font-black uppercase tracking-widest text-on-surface">After</div>
      </div>
    </div>
  );
};
