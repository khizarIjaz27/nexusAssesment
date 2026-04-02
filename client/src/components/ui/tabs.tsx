'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

export interface Tab {
  id: string;
  label: string;
  content?: ReactNode;
  badge?: number;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange?: (tabId: string) => void;
  className?: string;
}

export function Tabs({
  tabs,
  activeTab,
  onChange,
  className = '',
}: TabsProps) {
  const activeIndex = tabs.findIndex((tab) => tab.id === activeTab);

  return (
    <div className={`relative bg-white rounded-xl border border-[#ECEAE4] ${className}`}>
      {/* Tabs */}
      <div className="flex">
        {tabs.map((tab, index) => {
          const isActive = tab.id === activeTab;

          return (
            <button
              key={tab.id}
              onClick={() => onChange?.(tab.id)}
              disabled={tab.disabled}
              className={`
                relative px-4 py-3 font-medium text-sm transition-colors
                ${isActive ? 'text-[#2563A6]' : 'text-[#5A5750]'}
                ${!isActive ? 'hover:text-[#1C1A16]' : 'hover:text-[#2563A6]'}
                disabled:opacity-50 disabled:cursor-not-allowed
                interactive
              `}
            >
              {tab.label}
              {tab.badge && (
                <span className="ml-1 px-1.5 py-0.5 bg-[#9B2042] text-white text-xs rounded-full">
                  {tab.badge}
                </span>
              )}
              {/* Active indicator line */}
              {isActive && (
                <motion.div
                  layoutId="underline"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="absolute bottom-0 left-0 h-0.5 bg-[#2563A6] rounded-t"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div className="mt-6">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <motion.div
              key={tab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 10 }}
              transition={{ duration: 0.2 }}
              className={`overflow-hidden ${isActive ? '' : 'hidden absolute'}`}
            >
              <div className="p-4">
                {tab.content || tab.label}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
