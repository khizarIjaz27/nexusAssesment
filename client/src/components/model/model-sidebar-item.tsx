'use client';

import { motion } from 'framer-motion';

export interface ModelSidebarItemProps {
  icon: string;
  name: string;
  org: string;
  isActive?: boolean;
  onClick?: () => void;
}

export function ModelSidebarItem({
  icon,
  name,
  org,
  isActive = false,
  onClick,
}: ModelSidebarItemProps) {
  return (
    <motion.button
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.02, x: 2 }}
      onClick={onClick}
      className={`
        w-full flex items-start gap-3 p-3 rounded-lg
        ${isActive ? 'bg-[#2563A6] text-white' : 'bg-white text-[#1C1A16] hover:bg-[#F4F2EE]'}
        transition-all duration-200
        interactive
      `}
    >
      {/* Icon */}
      <div className={`w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center text-xl ${isActive ? 'bg-white text-[#1C1A16]' : 'bg-[#F4F2EE]'}`}>
        {icon}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm truncate">{name}</p>
        <p className="text-xs text-[#9E9B93] truncate">{org}</p>
      </div>

      {/* Live dot */}
      {isActive && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-2 h-2 rounded-full bg-[#2563A6]"
        />
      )}
    </motion.button>
  );
}
