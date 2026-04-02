'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Globe2,
  Mic,
  Paperclip,
  Search,
  Send,
  Sparkles,
  Wand2,
} from 'lucide-react';
import modelsData from '@/data/models.json';
import { Model } from '@/lib/types';
import { ModelSidebarItem } from '@/components/model/model-sidebar-item';
import { SearchInput } from '@/components/ui/search-input';
import { ChatBubble } from '@/components/chat/chat-bubble';
import * as api from '@/lib/api';

const starterPrompts = [
  'Help me choose the best model for my project',
  'Compare GPT-5 and Claude Opus for coding',
  'I need an AI model for image generation',
  'Show me the fastest and cheapest options',
];

function formatPrice(price: string) {
  return price.replace('/1M', '').replace('~', '');
}

export default function GetStartedPage() {
  const [message, setMessage] = useState('');
  const [modelSearch, setModelSearch] = useState('');
  const [models, setModels] = useState<Model[]>(modelsData as Model[]);
  const [loading, setLoading] = useState(true);
  const [activeModelId, setActiveModelId] = useState(() => {
    const initialModels = modelsData as Model[];
    const preferred = initialModels.find((model) => model.isFeatured || model.isTrending);
    return preferred?.id ?? initialModels[0]?.id ?? '';
  });
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    {
      role: 'assistant',
      content: 'Welcome! I can help you choose models, compare prices, and build the right prompt. Pick a model on the left or ask me anything below.',
    },
  ]);

  useEffect(() => {
    let mounted = true;

    async function loadModels() {
      setLoading(true);
      try {
        const response = await api.getModels(
          {
            search: '',
            lab: 'all',
            types: [],
            priceMax: null,
            minRating: null,
            sort: 'default',
          },
          1,
          1000,
        );

        if (!mounted) return;
        if (response.success && response.data.length) {
          setModels(response.data);
          setActiveModelId((current) => {
            const preferred = response.data.find((model) => model.isFeatured || model.isTrending);
            return response.data.find((model) => model.id === current)?.id ?? preferred?.id ?? response.data[0]?.id ?? current;
          });
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadModels();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const storedPrompt = window.sessionStorage.getItem('nexusai:discovery-prompt');
    const storedRoute = window.sessionStorage.getItem('nexusai:discovery-route');
    if (!storedPrompt) return;

    setMessage(storedPrompt);
    setMessages((current) => {
      if (current.some((msg) => msg.content.includes(storedPrompt))) {
        return current;
      }

      return [
        {
          role: 'assistant',
          content:
            storedRoute === '/agents'
              ? 'I picked up an agent-building prompt from the landing page. I can help you choose a model and set up the right tools.'
              : 'I picked up a prompt from the landing page. You can send it as-is or adjust it before we continue.',
        },
        ...current,
      ];
    });

    window.sessionStorage.removeItem('nexusai:discovery-prompt');
    window.sessionStorage.removeItem('nexusai:discovery-route');
    window.sessionStorage.removeItem('nexusai:discovery-source');
  }, []);

  const filteredModels = useMemo(() => {
    const q = modelSearch.trim().toLowerCase();
    const sorted = [...models].sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) return Number(b.isFeatured) - Number(a.isFeatured);
      if (a.isTrending !== b.isTrending) return Number(b.isTrending) - Number(a.isTrending);
      return b.rating - a.rating;
    });

    if (!q) return sorted;

    return sorted.filter((model) => {
      const haystack = [model.name, model.org, model.lab, model.desc, ...model.tags].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }, [modelSearch]);

  const activeModel = useMemo(() => {
    return (
      filteredModels.find((model) => model.id === activeModelId) ||
      models.find((model) => model.id === activeModelId) ||
      filteredModels[0] ||
      models[0]
    );
  }, [activeModelId, filteredModels]);

  const trendingModels = useMemo(() => {
    return [...models]
      .filter((model) => model.isFeatured || model.isTrending)
      .slice(0, 6);
  }, []);

  const handleSend = () => {
    const trimmed = message.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { role: 'user', content: trimmed }]);
    setMessage('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Good prompt. Based on what you asked, ${activeModel?.name ?? 'this model'} looks like a strong fit. I can also compare a few alternatives if you want.`,
        },
      ]);
    }, 700);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="min-h-[calc(100vh-73px)] bg-[#F4F2EE]"
    >
      <div className="mx-auto flex min-h-[calc(100vh-73px)] max-w-[1600px]">
        <aside className="hidden w-[258px] shrink-0 border-r border-[#ECEAE4] bg-white/90 px-4 py-5 xl:block xl:sticky xl:top-[73px] xl:h-[calc(100vh-73px)] xl:overflow-y-auto">
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">Models</p>
            <h2 className="mt-1 font-['Syne'] text-lg font-bold text-[#1C1A16]">Pick your assistant</h2>
          </div>

          <SearchInput
            value={modelSearch}
            onChange={setModelSearch}
            placeholder="Search 525 models..."
            fullWidth
            className="mb-4"
          />

          <div className="space-y-2">
            {filteredModels.slice(0, 14).map((model) => (
              <ModelSidebarItem
                key={model.id}
                icon={model.icon}
                name={model.name}
                org={model.org}
                isActive={model.id === activeModel?.id}
                onClick={() => setActiveModelId(model.id)}
              />
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-[#B7CCE3] bg-[#F3F8FC] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#2563A6]">
              <Globe2 className="h-4 w-4" />
              Need help choosing?
            </div>
            <p className="mt-1 text-sm leading-6 text-[#5A5750]">
              Ask the guide to compare models for your use case, budget, and speed.
            </p>
          </div>
        </aside>

        <main className="min-w-0 flex-1 border-x border-[#ECEAE4]">
          <div className="flex h-full flex-col">
            <div className="border-b border-[#ECEAE4] bg-[#F4F2EE] px-4 py-4 md:px-6">
              <div className="flex flex-wrap items-center gap-3">
                <div className="text-2xl font-bold tracking-[-0.03em] text-[#1C1A16] font-['Syne']">Get Started</div>
                <div className="rounded-full border border-[#ECEAE4] bg-white px-3 py-1 text-sm text-[#5A5750]">
                  {loading ? 'Loading models from API...' : 'Guided setup for model selection'}
                </div>
                <div className="ml-auto flex items-center gap-2 text-sm text-[#9E9B93]">
                  <Sparkles className="h-4 w-4 text-[#2563A6]" />
                  {activeModel?.name}
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-5 md:px-6">
              <div className="mx-auto flex max-w-4xl flex-col gap-4">
                <div className="rounded-[32px] border border-[#ECEAE4] bg-white p-6 shadow-[0_12px_40px_rgba(0,0,0,0.05)]">
                  <div className="mb-4 flex items-center justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#B7CCE3] bg-[#F3F8FC] text-[#2563A6]">
                      <Wand2 className="h-6 w-6" />
                    </div>
                  </div>
                  <h1 className="text-center font-['Syne'] text-3xl font-bold tracking-[-0.03em] text-[#1C1A16] md:text-4xl">
                    Welcome! I&apos;m here to help you 👋
                  </h1>
                  <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-7 text-[#5A5750]">
                    No tech background needed. Tell me what you&apos;d like to achieve and I&apos;ll help you discover what&apos;s possible, step by step.
                  </p>

                  <div className="mt-6 rounded-[28px] border border-[#ECEAE4] bg-[#F9F7F3] p-4">
                    <div className="mb-3 text-sm font-semibold uppercase tracking-[0.08em] text-[#2563A6]">
                      What would you like to do today?
                    </div>
                    <div className="grid gap-3 md:grid-cols-3">
                      {starterPrompts.map((prompt) => (
                        <button
                          key={prompt}
                          onClick={() => setMessage(prompt)}
                          className="rounded-2xl border border-[#ECEAE4] bg-white p-4 text-left text-sm text-[#1C1A16] interactive hover:border-[#2563A6]/40 hover:bg-[#EFF6FF]"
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
                      placeholder="Describe your project, ask a question, or just say hi — I&apos;m here to help..."
                      className="min-h-[48px] flex-1 resize-none border-none bg-transparent px-0 py-2 text-sm text-[#1C1A16] outline-none placeholder:text-[#9E9B93]"
                    />
                    <button className="mt-1 rounded-full border border-[#ECEAE4] bg-white p-2 text-[#9E9B93] interactive" title="Voice input">
                      <Mic className="h-4 w-4" />
                    </button>
                    <button className="mt-1 rounded-full border border-[#ECEAE4] bg-white p-2 text-[#9E9B93] interactive" title="Attach file">
                      <Paperclip className="h-4 w-4" />
                    </button>
                    <button
                      onClick={handleSend}
                      disabled={!message.trim()}
                      className="mt-1 inline-flex h-11 items-center justify-center rounded-full bg-[#2563A6] px-4 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(37,99,166,0.24)] interactive disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Send className="mr-2 h-4 w-4" />
                      Send
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {['Use cases', 'Monitor the situation', 'Create a prototype', 'Build a business plan', 'Analyze & research', 'Learn something'].map((chip) => (
                      <button
                        key={chip}
                        className="rounded-full border border-[#ECEAE4] bg-white px-3 py-1.5 text-xs text-[#5A5750] interactive hover:border-[#2563A6]/40 hover:text-[#2563A6]"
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

              {activeModel && (
                <div className="rounded-[28px] border border-[#ECEAE4] bg-[#F9F7F3] p-4">
              <div className="flex items-start gap-3">
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${activeModel.bg}`}>
                  {activeModel.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-base font-semibold text-[#1C1A16]">{activeModel.name}</div>
                  <div className="text-sm text-[#9E9B93]">{activeModel.org}</div>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Live
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-[#5A5750]">{activeModel.desc}</p>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-2xl border border-[#ECEAE4] bg-white p-3 text-center">
                  <div className="text-sm font-bold text-[#1C1A16]">{activeModel.rating.toFixed(1)}⭐</div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[#9E9B93]">Rating</div>
                </div>
                <div className="rounded-2xl border border-[#ECEAE4] bg-white p-3 text-center">
                  <div className="text-sm font-bold text-[#1C1A16]">{formatPrice(activeModel.price)}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[#9E9B93]">Price</div>
                </div>
                <div className="rounded-2xl border border-[#ECEAE4] bg-white p-3 text-center">
                  <div className="text-sm font-bold text-[#1C1A16]">{activeModel.variations.length || 1}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[#9E9B93]">Versions</div>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {activeModel.tags.slice(0, 4).map((tag) => (
                  <div key={tag} className="rounded-xl border border-[#ECEAE4] bg-white px-3 py-2 text-sm text-[#5A5750]">
                    {tag}
                  </div>
                ))}
              </div>

              <div className="mt-4 flex gap-2">
                <button className="flex-1 rounded-full bg-[#2563A6] px-4 py-2.5 text-sm font-semibold text-white interactive">
                  Open
                </button>
                <button className="flex-1 rounded-full border border-[#ECEAE4] px-4 py-2.5 text-sm font-semibold text-[#5A5750] interactive">
                  Details
                </button>
              </div>
            </div>
          )}

            <div className="mt-5 rounded-[28px] border border-[#ECEAE4] bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">Trending models</div>
                <h3 className="mt-1 font-['Syne'] text-lg font-bold text-[#1C1A16]">Quick switch</h3>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#2563A6]" />
            </div>

              <div className="space-y-2">
              {loading ? (
                <div className="rounded-2xl border border-dashed border-[#ECEAE4] bg-[#F9F7F3] p-4 text-sm text-[#9E9B93]">
                  Loading quick switch models...
                </div>
              ) : trendingModels.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => setActiveModelId(model.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-all interactive ${
                    model.id === activeModel?.id
                      ? 'border-[#2563A6] bg-[#EFF6FF]'
                      : 'border-[#ECEAE4] bg-[#F9F7F3] hover:border-[#2563A6]/40'
                  }`}
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${model.bg}`}>
                    {model.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-[#1C1A16]">{model.name}</div>
                    <div className="truncate text-xs text-[#9E9B93]">{model.org}</div>
                  </div>
                  <div className="text-xs font-semibold text-[#2563A6]">{formatPrice(model.price)}</div>
                </button>
              ))}
              </div>
            </div>
        </aside>
      </div>
    </motion.div>
  );
}

