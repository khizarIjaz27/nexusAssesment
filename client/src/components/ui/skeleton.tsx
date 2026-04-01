import { motion } from 'framer-motion';

export interface SkeletonProps {
  variant?: 'card' | 'text' | 'avatar';
  count?: number;
}

export function Skeleton({
  variant = 'card',
  count = 1,
}: SkeletonProps) {
  if (variant === 'card') {
    return (
      <div className="space-y-3">
        {Array.from({ length: count }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="bg-white rounded-2xl border border-[#ECEAE4] p-4"
          >
            <div className="animate-pulse bg-[#F4F2EE] rounded-lg h-40 mb-4" />
            <div className="h-20 bg-[#F4F2EE] rounded-lg w-3/4" />
            <div className="space-y-2">
              <div className="h-4 bg-[#F4F2EE] rounded w-full" />
              <div className="h-4 bg-[#F4F2EE] rounded w-2/3" />
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  if (variant === 'text') {
    return (
      <div className="space-y-2">
        {Array.from({ length: count }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, width: '100%' }}
            animate={{ opacity: 1, width: `${60 + i * 10}%` }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="h-4 bg-[#F4F2EE] rounded-lg"
          />
        ))}
      </div>
    );
  }

  if (variant === 'avatar') {
    return (
      <div className="space-y-2">
        {Array.from({ length: count }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="w-full aspect-square bg-[#F4F2EE] rounded-full"
          />
        ))}
      </div>
    );
  }

  return null;
}
