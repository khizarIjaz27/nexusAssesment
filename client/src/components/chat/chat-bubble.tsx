'use client';

import { useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';

export interface ChatBubbleProps {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: Date;
  toolLabel?: string;
  attachments?: Array<{
    kind: 'audio' | 'document' | 'image';
    name: string;
    url?: string;
    mimeType?: string;
    sizeLabel?: string;
    speechText?: string;
  }>;
}

export function ChatBubble({ role, content, timestamp, toolLabel, attachments = [] }: ChatBubbleProps) {
  const isUser = role === 'user';
  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const playSpeech = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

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
          ${isUser ? 'bg-gradient-to-r from-[#2563A6] to-[#3D86C7] text-white' : 'bg-[#ECEAE4] text-[#1C1A16]'}
        `}
      >
        {toolLabel && (
          <div className={`mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] ${isUser ? 'text-white/75' : 'text-[#2563A6]'}`}>
            {toolLabel}
          </div>
        )}
        {timestamp && isHydrated && (
          <div className={`text-xs mb-2 ${isUser ? 'text-right' : 'text-left'}`}>
            {new Intl.DateTimeFormat('en-US', {
              hour: '2-digit',
              minute: '2-digit',
            }).format(new Date(timestamp))}
          </div>
        )}
        <p className="text-base whitespace-pre-wrap break-words">{content}</p>
        {attachments.length > 0 && (
          <div className="mt-3 space-y-2">
            {attachments.map((attachment) => (
              <div
                key={`${attachment.kind}-${attachment.name}-${attachment.url ?? ''}`}
                className={`rounded-2xl border p-3 ${isUser ? 'border-white/20 bg-white/10' : 'border-[#D9D5CD] bg-white/75'}`}
              >
                <div className={`text-xs font-medium ${isUser ? 'text-white/80' : 'text-[#5A5750]'}`}>
                  {attachment.kind === 'audio' ? 'Audio clip' : attachment.kind === 'image' ? 'Image' : 'Document'}
                </div>
                <div className="mt-1 text-sm font-medium">{attachment.name}</div>
                {attachment.sizeLabel && (
                  <div className={`mt-1 text-xs ${isUser ? 'text-white/70' : 'text-[#7B776E]'}`}>
                    {attachment.sizeLabel}
                  </div>
                )}
                {attachment.kind === 'audio' && attachment.url && (
                  <audio controls className="mt-3 w-full">
                    <source src={attachment.url} type={attachment.mimeType ?? 'audio/webm'} />
                  </audio>
                )}
                {attachment.kind === 'audio' && !attachment.url && attachment.speechText && (
                  <button
                    type="button"
                    onClick={() => playSpeech(attachment.speechText!)}
                    className={`mt-3 rounded-full px-3 py-2 text-sm font-medium ${
                      isUser ? 'bg-white/15 text-white hover:bg-white/20' : 'bg-[#1C1A16] text-white hover:bg-[#2A2722]'
                    }`}
                  >
                    Play audio
                  </button>
                )}
                {attachment.kind === 'image' && attachment.url && (
                  <img
                    src={attachment.url}
                    alt={attachment.name}
                    className="mt-3 max-h-56 w-full rounded-xl object-cover"
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

