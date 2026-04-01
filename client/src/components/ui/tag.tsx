import { motion } from 'framer-motion';

export interface TagProps {
  variant: 'blue' | 'teal' | 'amber' | 'rose' | 'accent';
  size?: 'sm' | 'md';
  onRemove?: () => void;
  children: React.ReactNode;
  className?: string;
}

const variantClasses = {
  blue: 't-blue',
  teal: 't-teal',
  amber: 't-amber',
  rose: 't-rose',
  accent: 't-accent',
};

const sizeClasses = {
  sm: 'text-xs px-2 py-1',
  md: 'text-sm px-3 py-1.5',
};

export function Tag({
  variant,
  size = 'md',
  onRemove,
  children,
  className = '',
  ...props
}: TagProps) {
  const isRemovable = !!onRemove;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      onClick={(e) => e.stopPropagation()}
      className={`
        inline-flex items-center gap-2 font-medium rounded-full
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${isRemovable ? 'pr-7' : 'px-3'}
        ${isRemovable ? 'hover:opacity-90' : ''}
        ${className}
        interactive
      `}
      {...props}
    >
      {children}
      {isRemovable && (
        <span className="ml-1 text-[#9E9B93] hover:text-[#1C1A16] interactive">
          ✕
        </span>
      )}
    </motion.button>
  );
}
