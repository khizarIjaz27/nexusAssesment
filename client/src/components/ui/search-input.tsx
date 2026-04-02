'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface SearchInputProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onClear?: () => void;
  onSearch?: (value: string) => void;
  fullWidth?: boolean;
  autoFocus?: boolean;
  className?: string;
}

export function SearchInput({
  placeholder = 'Search...',
  value = '',
  onChange,
  onClear,
  onSearch,
  fullWidth = false,
  autoFocus = false,
  className = '',
}: SearchInputProps) {
  const [searchValue, setSearchValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    setSearchValue(value);
  }, [value]);

  // Debounce search
  useEffect(() => {
    if (onSearch && searchValue) {
      const timer = setTimeout(() => {
        onSearch(searchValue);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [onSearch, searchValue]);

  const handleClear = () => {
    setSearchValue('');
    onChange?.('');
    onClear?.();
  };

  const widthStyles = fullWidth ? 'w-full' : '';

  return (
    <div className={`relative ${widthStyles}`}>
      {/* Search icon */}
      <Search
        className={`absolute left-3 top-1/2 transform -translate-y-1/2 text-[#9E9B93] w-5 h-5 ${isFocused ? 'hidden' : ''}`}
      />

      {/* Input */}
      <motion.input
        ref={inputRef}
        type="text"
        value={searchValue}
        onChange={(e) => {
          setSearchValue(e.target.value);
          onChange?.(e.target.value);
        }}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && onSearch && searchValue) {
            onSearch(searchValue);
          }
        }}
        placeholder={placeholder}
        autoFocus={autoFocus}
        whileFocus={{ scale: 1.02 }}
        className={`
          ${isFocused ? 'pl-10' : 'pl-10'}
          ${searchValue ? 'pr-10' : 'pr-10'}
          py-2.5
          bg-white
          border ${isFocused ? 'border-[#2563A6] ring-2 ring-[#2563A6]/50' : 'border-[#ECEAE4]'}
          rounded-xl
          text-[#1C1A16]
          placeholder:text-[#9E9B93]
          focus:outline-none
          transition-all duration-200
          ${widthStyles}
          ${className}
        `}
      />

      {/* Clear button */}
      <AnimatePresence>
        {searchValue && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={handleClear}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1.5 rounded-lg text-[#9E9B93] hover:text-[#1C1A16] hover:bg-[#F4F2EE] transition-colors"
          >
            <X className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

