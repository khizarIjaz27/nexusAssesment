'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NUM_BARS = 24;
const UPDATE_INTERVAL = 1400; // 1.4 seconds

export interface SparklineProps {
  data?: number[];
  height?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
  className?: string;
}

const heightClasses = {
  sm: 'h-8',
  md: 'h-12',
  lg: 'h-16',
};

const createInitialBarHeights = () =>
  Array.from({ length: NUM_BARS }, (_, index) => {
    const wave = Math.sin((index / NUM_BARS) * Math.PI * 3);
    return 28 + ((wave + 1) / 2) * 52;
  });

export function Sparkline({
  data,
  height = 'md',
  showValue = false,
  className = '',
}: SparklineProps) {
  const [barHeights, setBarHeights] = useState<number[]>(() => data?.slice(0, NUM_BARS) ?? createInitialBarHeights());
  const [highlightedBar, setHighlightedBar] = useState(-1);

  // Auto-ticker effect: shift bars and add new random height
  useEffect(() => {
    const interval = setInterval(() => {
      setBarHeights((prev) => {
        const newHeights = [...prev.slice(1)];
        const newHeight = Math.random() * 100;
        newHeights.push(newHeight);
        return newHeights;
      });

      // Move highlight
      setHighlightedBar((prev) => (prev + 1) % NUM_BARS);
    }, UPDATE_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  const maxVal = Math.max(...barHeights);
  const activeColor = 'bg-[#2563A6]';
  const inactiveColor = 'bg-[#ECEAE4]';

  return (
    <div className={`inline-flex items-end gap-0.5 ${heightClasses[height]} ${className}`}>
      <AnimatePresence mode="sync">
        {barHeights.map((height, index) => (
          <motion.div
            key={`${index}-${height}`}
            layout
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: `${height}%`, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={`
              w-full rounded-sm relative overflow-hidden
              ${index === highlightedBar ? activeColor : inactiveColor}
            `}
          >
            {/* Shimmer effect on active bar */}
            {index === highlightedBar && (
              <motion.div
                layout
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{
                  duration: 1.5,
                  ease: 'easeInOut',
                  repeat: Infinity,
                  repeatType: 'loop',
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              />
            )}

            {/* Value tooltip on hover */}
            {showValue && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: -4 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.2 }}
                className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-[#1C1A16] text-white text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap z-10"
              >
                {Math.round(height)}%
              </motion.div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

