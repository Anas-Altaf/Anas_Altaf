'use client';
import { cn } from '@/lib/utils';
import React from 'react';

type InfiniteSliderProps = {
  children: React.ReactNode;
  gap?: number;
  duration?: number;
  reverse?: boolean;
  className?: string;
};

export function InfiniteSlider({
  children,
  gap = 16,
  duration = 25,
  reverse = false,
  className,
}: InfiniteSliderProps) {
  const items = React.Children.toArray(children);

  return (
    <div className={cn('overflow-hidden', className)}>
      <style>{`
        @keyframes infinite-scroll-fwd {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes infinite-scroll-rev {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        .infinite-track {
          display: flex;
          width: max-content;
          will-change: transform;
        }
        .infinite-track-fwd {
          animation: infinite-scroll-fwd linear infinite;
        }
        .infinite-track-rev {
          animation: infinite-scroll-rev linear infinite;
        }
      `}</style>
      <div
        className={cn('infinite-track', reverse ? 'infinite-track-rev' : 'infinite-track-fwd')}
        style={{
          gap: `${gap}px`,
          animationDuration: `${duration}s`,
        }}
      >
        {/* Original set */}
        {items.map((child, i) => (
          <div key={`a-${i}`} style={{ flexShrink: 0 }}>{child}</div>
        ))}
        {/* Duplicate set — seamless loop */}
        {items.map((child, i) => (
          <div key={`b-${i}`} style={{ flexShrink: 0 }} aria-hidden>{child}</div>
        ))}
      </div>
    </div>
  );
}
