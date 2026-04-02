import { HTMLAttributes } from 'react';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant: 'new' | 'hot' | 'open' | 'beta';
  size?: 'sm' | 'md';
}

const variantStyles = {
  new: 'bg-[rgba(30,77,168,0.1)] text-[#1E4DA8] border border-[rgba(30,77,168,0.2)]',
  hot: 'bg-[rgba(37,99,166,0.1)] text-[#2563A6] border border-[rgba(37,99,166,0.2)]',
  open: 'bg-[rgba(10,94,73,0.1)] text-[#0A5E49] border border-[rgba(10,94,73,0.2)]',
  beta: 'bg-[rgba(138,90,0,0.1)] text-[#8A5A00] border border-[rgba(138,90,0,0.2)]',
};

const sizeStyles = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
};

export function Badge({
  variant,
  size = 'md',
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center justify-center font-medium rounded-full
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
}
