'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Check, Layers3, Search, Sparkles, Trash2 } from 'lucide-react';
import { useAuthStore, useAgentStore } from '@/lib/store';
import { Model } from '@/lib/types';
import * as api from '@/lib/api';
import { useLanguage } from '@/components/providers/language-provider';

const toolOptions = [
  'Web search',
  'Files',
  'Database',
  'Email',
  'Calendar',
  'Slack',
  'CRM',
  'Browser',
];

export default function AgentsPage() {
  const { t } = useLanguage();
  const { isAuthenticated, checkAuth } = useAuthStore();
  const { agents, loading, error, fetchAgents, createAgent, deleteAgent } = useAgentStore();
  const [models, setModels] = useState<Model[]>([]);
  const [modelSearch, setModelSearch] = useState('');
  const [name, setName] = useState('');
  const [modelId, setModelId] = useState('');
  const [systemPrompt, setSystemPrompt] = useState('');
  const [selectedTools, setSelectedTools] = useState<string[]>(['Web search', 'Files']);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    checkAuth();
    fetchAgents();

    let mounted = true;
    api.getModels(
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
    ).then((response) => {
      if (!mounted || !response.success) return;
      setModels(response.data);
      const preferred = response.data.find((model) => model.isFeatured || model.isTrending) ?? response.data[0];
      if (preferred) {
        setModelId(preferred.id);
        setSystemPrompt(
          `You are ${preferred.name}, an AI agent that helps users solve tasks clearly and safely. Use tools when needed, explain your reasoning, and keep outputs concise and practical.`,
        );
      }
    });

    return () => {
      mounted = false;
    };
  }, [checkAuth, fetchAgents]);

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
  }, [modelSearch, models]);

  const activeModel = useMemo(
    () => models.find((model) => model.id === modelId) ?? filteredModels[0] ?? models[0],
    [filteredModels, modelId, models],
  );

  const handleCreate = async () => {
    if (!name.trim() || !modelId || !systemPrompt.trim()) return;
    setSaving(true);
    try {
      const created = await createAgent({
        name: name.trim(),
        modelId,
        systemPrompt: systemPrompt.trim(),
        tools: selectedTools,
      });

      if (created) {
        setName('');
        setSystemPrompt('');
        setSelectedTools(['Web search', 'Files']);
      }
    } finally {
      setSaving(false);
    }
  };

  const toggleTool = (tool: string) => {
    setSelectedTools((current) =>
      current.includes(tool)
        ? current.filter((item) => item !== tool)
        : [...current, tool],
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="min-h-[calc(100vh-73px)] bg-[#F4F2EE]"
    >
      <div className="mx-auto flex min-h-[calc(100vh-73px)] w-full max-w-[1600px] flex-col">
        <div className="border-b border-[#ECEAE4] bg-[#F4F2EE] px-4 py-4 md:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="text-2xl font-bold tracking-[-0.03em] text-[#1C1A16] font-['Syne']">
              Agent Builder
              
            </div>
            <div className="rounded-full border border-[#ECEAE4] bg-white px-3 py-1 text-sm text-[#5A5750]">
              {isAuthenticated ? t('agents.connected') : t('agents.localSession')}
            </div>
            <div className="ml-auto flex items-center gap-2 text-sm text-[#9E9B93]">
              <Sparkles className="h-4 w-4 text-[#2563A6]" />
              {loading ? t('agents.loadingAgents') : t('agents.savedAgents', { count: agents.length })}
            </div>
          </div>
        </div>

        <div className="grid flex-1 gap-0 xl:grid-cols-[320px_minmax(0,1fr)_330px]">
          <aside className="hidden border-r border-[#ECEAE4] bg-white/90 px-4 py-5 xl:block xl:overflow-y-auto">
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">{t('agents.savedAgentsLabel')}</p>
              <h2 className="mt-1 font-['Syne'] text-lg font-bold text-[#1C1A16]">{t('agents.manageWorkspace')}</h2>
            </div>

            <div className="rounded-full border border-[#ECEAE4] bg-[#F9F7F3] px-4 py-3">
              <div className="flex items-center gap-3">
                <Search className="h-4 w-4 text-[#9E9B93]" />
                <span className="text-sm text-[#9E9B93]">{t('agents.searchAgents')}</span>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {agents.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#ECEAE4] bg-[#F9F7F3] p-4 text-sm text-[#9E9B93]">
                  {t('agents.noAgents')}
                </div>
              ) : (
                agents.map((agent) => (
                  <div
                    key={agent.id}
                    className="rounded-2xl border border-[#ECEAE4] bg-white p-3 shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563A6]">
                        <Bot className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold text-[#1C1A16]">{agent.name}</div>
                        <div className="truncate text-xs text-[#9E9B93]">{agent.modelId}</div>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => deleteAgent(agent.id)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#ECEAE4] px-3 py-2 text-xs font-medium text-[#5A5750]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        {t('agents.quickDelete')}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </aside>

          <main className="min-w-0 border-x border-[#ECEAE4]">
            <div className="flex h-full flex-col">
              <div className="flex-1 overflow-y-auto px-4 py-5 md:px-6">
                <div className="mx-auto flex max-w-4xl flex-col gap-4">
                  <div className="rounded-[32px] border border-[#ECEAE4] bg-white p-6 shadow-[0_12px_40px_rgba(0,0,0,0.05)]">
                    <div className="mb-4 flex items-center justify-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#B7CCE3] bg-[#F3F8FC] text-[#2563A6]">
                        <Layers3 className="h-6 w-6" />
                      </div>
                    </div>
                    <h1 className="text-center font-['Syne'] text-3xl font-bold tracking-[-0.03em] text-[#1C1A16] md:text-4xl">
                      {t('agents.buildTitle')}
                    </h1>
                    <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-7 text-[#5A5750]">
                      {t('agents.buildSubtitle')}
                    </p>

                    {!isAuthenticated && (
                      <div className="mt-6 rounded-[24px] border border-[#B7CCE3] bg-[#F3F8FC] p-4 text-sm text-[#5A5750]">
                        {t('agents.prototypeNotice')}
                      </div>
                    )}
                  </div>

                  <div className="rounded-[32px] border border-[#ECEAE4] bg-white p-6 shadow-[0_12px_40px_rgba(0,0,0,0.05)]">
                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="block">
                        <span className="mb-2 block text-sm font-medium text-[#1C1A16]">{t('agents.agentName')}</span>
                        <input
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={t('agents.agentNamePlaceholder')}
                          className="w-full rounded-2xl border border-[#ECEAE4] bg-[#F9F7F3] px-4 py-3 text-sm text-[#1C1A16] outline-none focus:border-[#2563A6]"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-2 block text-sm font-medium text-[#1C1A16]">{t('agents.model')}</span>
                        <select
                          value={modelId}
                          onChange={(e) => {
                            setModelId(e.target.value);
                            const selected = models.find((model) => model.id === e.target.value);
                            if (selected && !systemPrompt.trim()) {
                              setSystemPrompt(
                                `You are ${selected.name}, an AI agent that helps users solve tasks clearly and safely. Use tools when needed, explain your reasoning, and keep outputs concise and practical.`,
                              );
                            }
                          }}
                          className="w-full rounded-2xl border border-[#ECEAE4] bg-[#F9F7F3] px-4 py-3 text-sm text-[#1C1A16] outline-none focus:border-[#2563A6]"
                        >
                          {filteredModels.map((model) => (
                            <option key={model.id} value={model.id}>
                              {model.name} · {model.org}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <label className="mt-4 block">
                      <span className="mb-2 block text-sm font-medium text-[#1C1A16]">{t('agents.systemPrompt')}</span>
                      <textarea
                        value={systemPrompt}
                        onChange={(e) => setSystemPrompt(e.target.value)}
                        rows={7}
                        className="w-full rounded-2xl border border-[#ECEAE4] bg-[#F9F7F3] px-4 py-3 text-sm leading-6 text-[#1C1A16] outline-none focus:border-[#2563A6]"
                        placeholder={t('agents.systemPromptPlaceholder')}
                      />
                    </label>

                    <div className="mt-4">
                      <div className="mb-2 text-sm font-medium text-[#1C1A16]">{t('agents.tools')}</div>
                      <div className="flex flex-wrap gap-2">
                        {toolOptions.map((tool) => (
                          <button
                            type="button"
                            key={tool}
                            onClick={() => toggleTool(tool)}
                            className={`rounded-full border px-3 py-2 text-sm transition-all ${
                              selectedTools.includes(tool)
                                ? 'border-[#2563A6] bg-[#EFF6FF] text-[#2563A6]'
                                : 'border-[#ECEAE4] bg-white text-[#5A5750] hover:border-[#2563A6]/40'
                            }`}
                          >
                            {selectedTools.includes(tool) ? <Check className="mr-1 inline h-3.5 w-3.5" /> : null}
                            {tool}
                          </button>
                        ))}
                      </div>
                    </div>

                    {error ? (
                      <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                        {error}
                      </div>
                    ) : null}

                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleCreate}
                        disabled={saving || !name.trim() || !modelId || !systemPrompt.trim()}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563A6] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(37,99,166,0.24)] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {saving ? t('agents.saving') : t('agents.createAgent')}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setName('');
                          setSystemPrompt('');
                          setSelectedTools(['Web search', 'Files']);
                        }}
                        className="rounded-full border border-[#ECEAE4] px-5 py-3 text-sm font-semibold text-[#5A5750]"
                      >
                        {t('common.reset')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>

          <aside className="hidden border-l border-[#ECEAE4] bg-white/90 px-4 py-5 xl:block xl:overflow-y-auto">
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">Active model</p>
              <h2 className="mt-1 font-['Syne'] text-lg font-bold text-[#1C1A16]">{t('agents.selectedForAgent')}</h2>
            </div>

            {activeModel ? (
              <div className="rounded-[28px] border border-[#ECEAE4] bg-[#F9F7F3] p-4">
                <div className="flex items-start gap-3">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${activeModel.bg}`}>
                    {activeModel.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-base font-semibold text-[#1C1A16]">{activeModel.name}</div>
                    <div className="text-sm text-[#9E9B93]">{activeModel.org}</div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-6 text-[#5A5750]">{activeModel.desc}</p>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="rounded-2xl border border-[#ECEAE4] bg-white p-3 text-center">
                    <div className="text-sm font-bold text-[#1C1A16]">{activeModel.rating.toFixed(1)}⭐</div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[#9E9B93]">{t('chat.rating')}</div>
                  </div>
                  <div className="rounded-2xl border border-[#ECEAE4] bg-white p-3 text-center">
                    <div className="text-sm font-bold text-[#1C1A16]">{activeModel.price}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[#9E9B93]">{t('chat.price')}</div>
                  </div>
                  <div className="rounded-2xl border border-[#ECEAE4] bg-white p-3 text-center">
                    <div className="text-sm font-bold text-[#1C1A16]">{activeModel.variations.length || 1}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[#9E9B93]">{t('chat.versions')}</div>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {activeModel.tags.slice(0, 4).map((tag) => (
                    <div key={tag} className="rounded-xl border border-[#ECEAE4] bg-white px-3 py-2 text-sm text-[#5A5750]">
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-[28px] border border-dashed border-[#ECEAE4] bg-white p-4 text-sm text-[#9E9B93]">
                {t('agents.chooseModelHint')}
              </div>
            )}
          </aside>
        </div>
      </div>
    </motion.div>
  );
}

