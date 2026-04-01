'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mic, Paperclip, Search, Sparkles, Wand2 } from 'lucide-react';
import modelsData from '@/data/models.json';
import { Model } from '@/lib/types';
import { ChatBubble } from '@/components/chat/chat-bubble';
import { FooterStrip } from '@/components/sections/footer-strip';

const models = modelsData as Model[];

const quickPrompts = [
  'Help me choose the best model for my project',
  'Compare GPT-5 and Claude Opus for coding',
  'I need an AI model for image generation',
  'Show me the fastest and cheapest options',
];

function formatPrice(price: string) {
  return price.replace('/1M', '').replace('~', '');
}

export default function ChatPage() {
  const featuredModel = useMemo(
    () => models.find((model) => model.isFeatured || model.isTrending) ?? models[0],
    [],
  );
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    {
      role: 'assistant',
      content:
        'Welcome to Chat Hub. Ask me anything about models, prompts, pricing, or the best fit for your use case.',
    },
  ]);

  const handleSend = (text?: string) => {
    const trimmed = (text ?? message).trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { role: 'user', content: trimmed }]);
    setMessage('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'I can help with that. If you want, I can compare models, explain tradeoffs, or recommend the best option for your task and budget.',
        },
      ]);
    }, 650);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="min-h-[calc(100vh-73px)] bg-[#F4F2EE]"
    >
      <div className="mx-auto flex min-h-[calc(100vh-73px)] w-full max-w-[1600px] flex-col">
        <div className="border-b border-[#ECEAE4] bg-[#F4F2EE] px-4 py-4 md:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="text-2xl font-bold tracking-[-0.03em] text-[#1C1A16] font-['Syne']">Chat Hub</div>
            <div className="rounded-full border border-[#ECEAE4] bg-white px-3 py-1 text-sm text-[#5A5750]">
              Ask for help, compare models, or build prompts
            </div>
            <div className="ml-auto flex items-center gap-2 text-sm text-[#9E9B93]">
              <Sparkles className="h-4 w-4 text-[#C8622E]" />
              {featuredModel?.name ?? 'Featured model'}
            </div>
          </div>
        </div>

        <div className="flex min-h-0 flex-1">
          <aside className="hidden w-[258px] shrink-0 border-r border-[#ECEAE4] bg-white/90 px-4 py-5 xl:block xl:sticky xl:top-[73px] xl:h-[calc(100vh-73px)] xl:overflow-y-auto">
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">Models</p>
              <h2 className="mt-1 font-['Syne'] text-lg font-bold text-[#1C1A16]">Pick your assistant</h2>
            </div>

            <div className="mb-4 rounded-full border border-[#ECEAE4] bg-[#F9F7F3] px-4 py-3">
              <div className="flex items-center gap-3">
                <Search className="h-4 w-4 text-[#9E9B93]" />
                <span className="text-sm text-[#9E9B93]">Search 525 models...</span>
              </div>
            </div>

            <div className="space-y-2">
              {models.slice(0, 12).map((model) => (
                <button
                  key={model.id}
                  className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-all interactive ${
                    model.id === featuredModel?.id
                      ? 'border-[#C8622E] bg-[#FDF1EB]'
                      : 'border-[#ECEAE4] bg-white hover:border-[#C8622E]/30 hover:bg-[#FFF7F2]'
                  }`}
                  onClick={() => setMessage(`Tell me about ${model.name}`)}
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${model.bg}`}>
                    {model.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-[#1C1A16]">{model.name}</div>
                    <div className="truncate text-xs text-[#9E9B93]">{model.org}</div>
                  </div>
                  {model.isTrending ? (
                    <span className="rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-semibold text-emerald-700">
                      Live
                    </span>
                  ) : null}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-[#EAC7B0] bg-[#FEF6F1] p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#C8622E]">
                <Wand2 className="h-4 w-4" />
                Need help choosing?
              </div>
              <p className="mt-1 text-sm leading-6 text-[#5A5750]">
                Ask the guide to compare models for your use case, budget, and speed.
              </p>
            </div>
          </aside>

          <main className="min-w-0 flex-1 border-x border-[#ECEAE4]">
            <div className="flex h-full flex-col">
              <div className="flex-1 overflow-y-auto px-4 py-5 md:px-6">
                <div className="mx-auto flex max-w-4xl flex-col gap-4">
                  <div className="rounded-[32px] border border-[#ECEAE4] bg-white p-6 shadow-[0_12px_40px_rgba(0,0,0,0.05)]">
                    <div className="mb-4 flex items-center justify-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#EAC7B0] bg-[#FEF6F1] text-[#C8622E]">
                        <Wand2 className="h-6 w-6" />
                      </div>
                    </div>
                    <h1 className="text-center font-['Syne'] text-3xl font-bold tracking-[-0.03em] text-[#1C1A16] md:text-4xl">
                      Welcome! I&apos;m here to help you
                    </h1>
                    <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-7 text-[#5A5750]">
                      No tech background needed. Tell me what you&apos;d like to achieve and I&apos;ll help you discover
                      what&apos;s possible, step by step.
                    </p>

                    <div className="mt-6 rounded-[28px] border border-[#ECEAE4] bg-[#F9F7F3] p-4">
                      <div className="mb-3 text-sm font-semibold uppercase tracking-[0.08em] text-[#C8622E]">
                        What would you like to do today?
                      </div>
                      <div className="grid gap-3 md:grid-cols-3">
                        {quickPrompts.map((prompt) => (
                          <button
                            key={prompt}
                            onClick={() => handleSend(prompt)}
                            className="rounded-2xl border border-[#ECEAE4] bg-white p-4 text-left text-sm text-[#1C1A16] interactive hover:border-[#C8622E]/40 hover:bg-[#FDF1EB]"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 text-center text-sm text-[#9E9B93]">
                      Or type anything below
                    </div>
                  </div>

                  {messages.map((msg, index) => (
                    <ChatBubble key={`${msg.role}-${index}`} role={msg.role} content={msg.content} />
                  ))}
                </div>
              </div>

              <footer className="border-t border-[#ECEAE4] bg-white">
                <div className="mx-auto max-w-4xl px-4 py-4 md:px-6">
                  <div className="rounded-[28px] border border-[#ECEAE4] bg-[#F9F7F3] p-3">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#9E9B93]">
                        <Search className="h-4 w-4" />
                      </div>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                          }
                        }}
                        placeholder="Describe your project, ask a question, or just say hi - I&apos;m here to help..."
                        className="min-h-[48px] flex-1 resize-none border-none bg-transparent px-0 py-2 text-sm text-[#1C1A16] outline-none placeholder:text-[#9E9B93]"
                      />
                      <button
                        className="mt-1 rounded-full border border-[#ECEAE4] bg-white p-2 text-[#9E9B93] interactive"
                        title="Voice input"
                      >
                        <Mic className="h-4 w-4" />
                      </button>
                      <button
                        className="mt-1 rounded-full border border-[#ECEAE4] bg-white p-2 text-[#9E9B93] interactive"
                        title="Attach file"
                      >
                        <Paperclip className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleSend()}
                        disabled={!message.trim()}
                        className="mt-1 inline-flex h-11 items-center justify-center rounded-full bg-[#C8622E] px-4 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(200,98,46,0.24)] interactive disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <ArrowRight className="mr-2 h-4 w-4" />
                        Send
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {[
                        'Use cases',
                        'Monitor the situation',
                        'Create a prototype',
                        'Build a business plan',
                        'Analyze & research',
                        'Learn something',
                      ].map((chip) => (
                        <button
                          key={chip}
                          className="rounded-full border border-[#ECEAE4] bg-white px-3 py-1.5 text-xs text-[#5A5750] interactive hover:border-[#C8622E]/40 hover:text-[#C8622E]"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </footer>
            </div>
          </main>

          <aside className="hidden w-[302px] shrink-0 border-l border-[#ECEAE4] bg-white/90 px-4 py-5 xl:block xl:sticky xl:top-[73px] xl:h-[calc(100vh-73px)] xl:overflow-y-auto">
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">Active model</p>
              <h2 className="mt-1 font-['Syne'] text-lg font-bold text-[#1C1A16]">Currently selected</h2>
            </div>

            {featuredModel && (
              <div className="rounded-[28px] border border-[#ECEAE4] bg-[#F9F7F3] p-4">
                <div className="flex items-start gap-3">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${featuredModel.bg}`}>
                    {featuredModel.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-base font-semibold text-[#1C1A16]">{featuredModel.name}</div>
                    <div className="text-sm text-[#9E9B93]">{featuredModel.org}</div>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Live
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-[#5A5750]">{featuredModel.desc}</p>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="rounded-2xl border border-[#ECEAE4] bg-white p-3 text-center">
                    <div className="text-sm font-bold text-[#1C1A16]">{featuredModel.rating.toFixed(1)}⭐</div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[#9E9B93]">Rating</div>
                  </div>
                  <div className="rounded-2xl border border-[#ECEAE4] bg-white p-3 text-center">
                    <div className="text-sm font-bold text-[#1C1A16]">{formatPrice(featuredModel.price)}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[#9E9B93]">Price</div>
                  </div>
                  <div className="rounded-2xl border border-[#ECEAE4] bg-white p-3 text-center">
                    <div className="text-sm font-bold text-[#1C1A16]">{featuredModel.variations.length || 1}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[#9E9B93]">Versions</div>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {featuredModel.tags.slice(0, 4).map((tag) => (
                    <div key={tag} className="rounded-xl border border-[#ECEAE4] bg-white px-3 py-2 text-sm text-[#5A5750]">
                      {tag}
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex gap-2">
                  <button className="flex-1 rounded-full bg-[#C8622E] px-4 py-2.5 text-sm font-semibold text-white interactive">
                    Open
                  </button>
                  <button className="flex-1 rounded-full border border-[#ECEAE4] px-4 py-2.5 text-sm font-semibold text-[#5A5750] interactive">
                    Details
                  </button>
                </div>
              </div>
            )}

            <div className="mt-5 rounded-[28px] border border-[#ECEAE4] bg-white p-4">
              <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">Quick tips</div>
              <div className="mt-3 space-y-2 text-sm leading-6 text-[#5A5750]">
                <p>Ask for comparisons when you are unsure.</p>
                <p>Use the left rail to switch models quickly.</p>
                <p>Try a starter prompt to get a better answer fast.</p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <FooterStrip className="border-t border-[#2E2C28]" />
    </motion.div>
  );
}
