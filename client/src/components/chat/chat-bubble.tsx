'use client';

import { motion } from 'framer-motion';

export interface ChatBubbleProps {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: Date;
}

export function ChatBubble({ role, content, timestamp }: ChatBubbleProps) {
  const isUser = role === 'user';
  const isAssistant = role === 'assistant';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
    >
      <div
        className={`
          max-w-2xl px-4 py-3 rounded-2xl
          ${isUser ? 'bg-gradient-to-r from-[#C8622E] to-[#E07C3C] text-white' : 'bg-[#ECEAE4] text-[#1C1A16]'}
        `}
      >
        {timestamp && (
          <div className={`text-xs mb-2 ${isUser ? 'text-right' : 'text-left'}`}>
            {new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        )}
        <p className="text-base whitespace-pre-wrap break-words">{content}</p>
      </div>
    </motion.div>
  );
}