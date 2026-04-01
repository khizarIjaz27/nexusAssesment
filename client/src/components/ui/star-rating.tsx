'use client';

import { Star, StarHalf } from 'lucide-react';
import { motion } from 'framer-motion';

export interface StarRatingProps {
  rating: number;
  maxRating?: number;
  readonly?: boolean;
  onRate?: (rating: number) => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const starColors = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

export function StarRating({
  rating,
  maxRating = 5,
  readonly = false,
  onRate,
  size = 'md',
  className = '',
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  const handleClick = (index: number) => {
    if (readonly) return;
    onRate?.(index + (hasHalfStar ? 0.5 : 1));
  };

  const renderStar = (index: number) => {
    const isFilled = index < fullStars;
    const isHalf = index === fullStars && hasHalfStar;

    const StarIcon = isHalf ? StarHalf : Star;
    const starColor = isFilled ? 'text-[#FFD700]' : 'text-[#ECEAE4]';

    return (
      <motion.button
        key={index}
        onClick={() => handleClick(index)}
        initial={{ opacity: 0, rotate: -180 }}
        animate={{ opacity: 1, rotate: 0 }}
        whileHover={{ scale: 1.1 }}
        className="interactive"
        disabled={readonly}
      >
        <StarIcon
          className={`${starColors[size]} ${starColor} ${!readonly ? 'hover:fill-[#FFD700]' : ''}`}
          fill={isFilled ? 'currentColor' : 'none'}
        />
      </motion.button>
    );
  };

  return (
    <div className={`inline-flex items-center gap-0.5 ${className}`}>
      {Array.from({ length: maxRating }).map((_, index) => renderStar(index))}
    </div>
  );
}
