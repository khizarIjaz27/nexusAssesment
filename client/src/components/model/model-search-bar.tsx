'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Mic, Image as ImageIcon, FileIcon } from 'lucide-react';

export interface ModelSearchBarProps {
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: () => void;
  placeholder?: string;
}

export function ModelSearchBar({
  value = '',
  onChange,
  onSearch,
  placeholder = 'Search models...',
}: ModelSearchBarProps) {
  const [searchValue, setSearchValue] = useState(value);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative mb-4">
      {/* Search icon */}
      <Search
        className={`absolute left-3 top-1/2 transform -translate-y-1/2 text-[#9E9B93] w-5 h-5 ${isFocused ? 'hidden' : ''}`}
      />

      {/* Input */}
      <motion.input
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
            onSearch();
          }
        }}
        placeholder={placeholder}
        whileFocus={{ scale: 1.02 }}
        className={`
          w-full pl-10 pr-32 py-3
          bg-white
          border ${isFocused ? 'border-[#2563A6] ring-2 ring-[#2563A6]/20' : 'border-[#ECEAE4]'}
          rounded-xl
          text-[#1C1A16]
          placeholder:text-[#9E9B93]
          focus:outline-none
          transition-all duration-200
        `}
      />

      {/* Action buttons */}
      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
        {/* Mic */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 rounded-lg bg-white hover:bg-[#F4F2EE] border border-[#ECEAE4] transition-colors"
          title="Voice input"
        >
          <Mic className="w-4 h-4 text-[#5A5750]" />
        </motion.button>

        {/* File */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 rounded-lg bg-white hover:bg-[#F4F2EE] border border-[#ECEAE4] transition-colors"
          title="Upload file"
        >
          <FileIcon className="w-4 h-4 text-[#5A5750]" />
        </motion.button>

        {/* Image */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 rounded-lg bg-white hover:bg-[#F4F2EE] border border-[#ECEAE4] transition-colors"
          title="Upload image"
        >
          <ImageIcon className="w-4 h-4 text-[#5A5750]" />
        </motion.button>

        {/* Separator */}
        <div className="w-px h-6 bg-[#ECEAE4]" />

        {/* Go button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => onSearch && searchValue ? onSearch() : null}
          disabled={!onSearch || !searchValue}
          className="px-4 py-2.5 bg-gradient-to-r from-[#2563A6] to-[#3D86C7] text-white font-medium rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Go
        </motion.button>
      </div>
    </div>
  );
}
