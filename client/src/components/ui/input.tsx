import { InputHTMLAttributes, forwardRef } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { label, error, icon, fullWidth = false, className = '', ...props },
    ref
  ) => {
    const widthStyles = fullWidth ? 'w-full' : '';

    return (
      <div className={`${widthStyles}`}>
        {label && (
          <label className="block text-sm font-medium text-[#5A5750] mb-1.5">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#9E9B93]">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={`
              ${widthStyles}
              ${icon ? 'pl-10' : 'pl-3'}
              pr-3 py-2.5
              bg-white
              border ${error ? 'border-[#9B2042]' : 'border-[#ECEAE4]'}
              rounded-lg
              text-[#1C1A16]
              placeholder:text-[#9E9B93]
              focus:outline-none
              focus:ring-2
              ${error ? 'focus:ring-[#9B2042]' : 'focus:ring-[#2563A6]'}
              focus:ring-offset-2
              transition-all duration-200
              ${className}
            `}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1.5 text-sm text-[#9B2042]">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };

