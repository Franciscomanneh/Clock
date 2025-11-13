"use client";

import { useState, useEffect } from 'react';

const formatTimeUnit = (unit: number) => unit.toString().padStart(2, '0');

function ClockSkeleton() {
    return (
        <div className="flex flex-col items-center justify-center font-headline animate-pulse w-72 h-72 md:w-96 md:h-96 rounded-full border-4 border-primary/10 bg-background/20 shadow-lg">
            <div className="flex flex-col items-center">
                <div className="flex items-end gap-2 md:gap-4">
                    <div className="flex items-center text-6xl md:text-9xl font-bold text-primary/50 tabular-nums">
                        <span>00</span>
                        <span className="mx-1 mb-2 text-5xl md:text-7xl md:mb-3">:</span>
                        <span>00</span>
                        <span className="mx-1 mb-2 text-5xl md:text-7xl md:mb-3">:</span>
                        <span>00</span>
                    </div>
                    <span className="text-2xl md:text-4xl font-medium text-accent/50 mb-1 md:mb-3">PM</span>
                </div>
                <p className="text-lg md:text-2xl text-accent/50 mt-2">Loading date...</p>
            </div>
        </div>
    );
}

export function Clock() {
  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  useEffect(() => {
    setCurrentTime(new Date());

    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  if (!currentTime) {
    return <ClockSkeleton />;
  }

  const hours = currentTime.getHours();
  const minutes = currentTime.getMinutes();
  const seconds = currentTime.getSeconds();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const formattedHours = formatTimeUnit(hours % 12 || 12);
  const formattedMinutes = formatTimeUnit(minutes);
  const formattedSeconds = formatTimeUnit(seconds);

  const formattedDate = currentTime.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div key={currentTime.getTime()} className="flex flex-col items-center justify-center font-headline animate-fade-in w-72 h-72 md:w-96 md:h-96 rounded-full border-4 border-primary/20 bg-background/30 shadow-2xl backdrop-blur-sm" aria-live="polite" aria-atomic="true">
      <div className="flex items-end gap-2 md:gap-4">
        <div className="flex items-center text-6xl md:text-9xl font-bold text-primary text-glow-primary tabular-nums">
            <span>{formattedHours}</span>
            <span className="mx-1 mb-2 text-5xl md:text-7xl md:mb-3">:</span>
            <span>{formattedMinutes}</span>
            <span className="mx-1 mb-2 text-5xl md:text-7xl md:mb-3">:</span>
            <span>{formattedSeconds}</span>
        </div>
        <span className="text-2xl md:text-4xl font-medium text-accent text-glow-accent mb-1 md:mb-3">{ampm}</span>
      </div>
      <p className="text-lg md:text-2xl text-accent text-glow-accent mt-2">{formattedDate}</p>
    </div>
  );
}
