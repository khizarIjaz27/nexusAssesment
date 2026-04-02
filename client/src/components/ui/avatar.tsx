import { HTMLAttributes } from 'react';

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  icon?: React.ReactNode;
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

const sizeClasses = {
  sm: 'w-8 h-8 text-sm',
  md: 'w-12 h-12 text-base',
  lg: 'w-16 h-16 text-xl',
};

const avatarColors = [
  'bg-[#10A37F]',
  'bg-[#2563A6]',
  'bg-[#4285F4]',
  'bg-[#0866FF]',
  'bg-[#2E9E5B]',
  'bg-[#FF6A00]',
  'bg-[#1a1a1a]',
  'bg-[#5A5750]',
  'bg-[#39594D]',
  'bg-[#0078D4]',
  'bg-[#FF9900]',
  'bg-[#2932E1]',
  'bg-[#1565C0]',
  'bg-[#5C35CC]',
  'bg-[#7B2D8B]',
  'bg-[#76B900]',
  'bg-[#20808D]',
  'bg-[#7B5EA7]',
  'bg-[#2E4057]',
  'bg-[#7A1FFF]',
  'bg-[#34A853]',
  'bg-[#FF3621]',
  'bg-[#006699]',
  'bg-[#009B77]',
  'bg-[#FF6B35]',
  'bg-[#E63946]',
  'bg-[#F4A261]',
  'bg-[#00C6FF]',
  'bg-[#FFD21E]',
  'bg-[#EF233C]',
  'bg-[#6C3483]',
];

const getColor = (index: number) => avatarColors[index % avatarColors.length];

const hashString = (value: string) => {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }

  return hash;
};

export function Avatar({
  src,
  alt,
  icon,
  initials,
  size = 'md',
  loading = false,
  className = '',
  ...props
}: AvatarProps) {
  const seed = initials ?? alt ?? src ?? (icon ? 'icon' : 'avatar');
  const colorIndex = hashString(seed) % avatarColors.length;

  if (loading) {
    return (
      <div className={`rounded-full ${sizeClasses[size]} ${getColor(colorIndex)} animate-pulse ${className}`}>
        <div className="flex items-center justify-center w-full h-full text-white text-lg font-medium">
          <svg
            className="w-1/2 h-1/2 animate-spin"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </div>
      </div>
    );
  }

  if (initials) {
    return (
      <div
        className={`rounded-full ${sizeClasses[size]} ${getColor(colorIndex)} ${className}`}
        {...props}
      >
        <span className="text-white font-semibold">
          {initials}
        </span>
      </div>
    );
  }

  if (icon) {
    return (
      <div
        className={`rounded-full ${sizeClasses[size]} ${getColor(colorIndex)} ${className}`}
        {...props}
      >
        {icon}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`rounded-full ${sizeClasses[size]} bg-white border-2 border-[#ECEAE4] ${className}`}
      {...props}
    />
  );
}

