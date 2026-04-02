import { motion } from 'framer-motion';

export interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon?: React.ReactNode;
  color?: 'blue' | 'teal' | 'amber' | 'rose' | 'accent';
  size?: 'sm' | 'md';
  className?: string;
}

const colorClasses = {
  blue: 'border-l-[#1E4DA8]',
  teal: 'border-l-[#0A5E49]',
  amber: 'border-l-[#8A5A00]',
  rose: 'border-l-[#9B2042]',
  accent: 'border-l-[#2563A6]',
};

const sizeClasses = {
  sm: 'p-3',
  md: 'p-4',
};

export function StatCard({
  label,
  value,
  sublabel,
  icon,
  color = 'blue',
  size = 'md',
  className = '',
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className={`
        bg-white rounded-xl border-l-4
        ${colorClasses[color]}
        ${sizeClasses[size]}
        ${className}
      `}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-[#9E9B93] text-sm font-medium mb-0.5">
            {label}
          </p>
          {typeof value === 'number' ? (
            <p className="text-2xl font-bold font-['Syne'] text-[#1C1A16]">
              {value.toLocaleString()}
            </p>
          ) : (
            <p className="text-lg font-semibold text-[#1C1A16]">
              {value}
            </p>
          )}
          {sublabel && (
            <p className="text-[#5A5750] text-xs mt-1">
              {sublabel}
            </p>
          )}
        </div>
        {icon && (
          <div className="text-[#9E9B93]">
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  );
}

