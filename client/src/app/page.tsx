'use client';

import { useEffect, useRef, useState, type ElementType } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Brain,
  ChartColumn,
  CircleHelp,
  FileText,
  ImageIcon,
  Mic,
  PenLine,
  Presentation,
  Search,
  Sparkles,
  Video,
  Wand2,
  MessageSquareText,
  Layers3,
  X,
} from 'lucide-react';
import * as api from '@/lib/api';
import { useLanguage } from '@/components/providers/language-provider';

const featurePills = ['Chat Hub', 'Marketplace', 'Discover New', 'Agents'];

type DiscoveryAction = {
  id: string;
  label: string;
  sub: string;
  intent: string;
  prompt: string;
};

type HomeLab = {
  id: string;
  name: string;
  icon: string;
  modelCount?: number;
};

const defaultActions: DiscoveryAction[] = [
  { id: 'create-image', label: 'Create image', sub: 'Art, photos, designs', intent: 'image', prompt: 'Create a detailed image-generation prompt for my idea.' },
  { id: 'generate-audio', label: 'Generate Audio', sub: 'Voice, narration, sound', intent: 'audio', prompt: 'Help me generate audio for my project.' },
  { id: 'create-video', label: 'Create video', sub: 'Short clips, demos', intent: 'video', prompt: 'Help me create a video for my idea.' },
  { id: 'create-slides', label: 'Create slides', sub: 'Decks, presentations', intent: 'slides', prompt: 'Help me create a presentation deck.' },
  { id: 'create-infographs', label: 'Create Infographs', sub: 'Visual summaries', intent: 'infographic', prompt: 'Help me create an infographic.' },
  { id: 'create-quiz', label: 'Create quiz', sub: 'Tests, training, learning', intent: 'quiz', prompt: 'Help me create a quiz.' },
  { id: 'create-flashcards', label: 'Create Flashcards', sub: 'Study sets, recall', intent: 'flashcards', prompt: 'Help me create flashcards.' },
  { id: 'create-mindmap', label: 'Create Mind map', sub: 'Ideas, planning, structure', intent: 'mindmap', prompt: 'Help me create a mind map.' },
  { id: 'analyze-data', label: 'Analyze Data', sub: 'CSV, PDF, reports', intent: 'data', prompt: 'Help me analyze my data and summarize the key insights.' },
  { id: 'write-content', label: 'Write content', sub: 'Posts, emails, stories', intent: 'write', prompt: 'Help me write content.' },
  { id: 'code-generation', label: 'Code Generation', sub: 'Build, debug, refactor', intent: 'code', prompt: 'Help me with code generation and debugging.' },
  { id: 'document-analysis', label: 'Document Analysis', sub: 'Extract key info', intent: 'document', prompt: 'Help me analyze this document.' },
];

export default function HomePage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [searchValue, setSearchValue] = useState('');
  const [actions, setActions] = useState<DiscoveryAction[]>(defaultActions);
  const [labs, setLabs] = useState<HomeLab[]>([]);
  const [featuredModels, setFeaturedModels] = useState<Array<{
    id: string;
    icon: string;
    bg: string;
    name: string;
    org: string;
    desc: string;
    tags: string[];
    rating: number;
    reviews: number;
    price: string;
    badge?: string;
    badgeClass?: string;
  }>>([]);
  const [attachedFiles, setAttachedFiles] = useState<Array<{ type: 'file' | 'image'; name: string }>>([]);
  const [voiceOn, setVoiceOn] = useState(false);
  const [resolving, setResolving] = useState(false);
  const [discoveryResult, setDiscoveryResult] = useState<{
    title: string;
    summary: string;
    prompt: string;
    route: string;
    intent: string;
    suggestedModels: Array<{ id: string; name: string; org: string }>;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const openChatHub = (prompt: string, source: string, attachments?: Array<{ type: string; name?: string }>) => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('nexusai:discovery-prompt', prompt);
      window.sessionStorage.setItem('nexusai:discovery-source', source);
      window.sessionStorage.setItem('nexusai:discovery-route', '/chat');
      if (attachments?.length) {
        window.sessionStorage.setItem('nexusai:discovery-attachments', JSON.stringify(attachments));
      } else {
        window.sessionStorage.removeItem('nexusai:discovery-attachments');
      }
    }

    router.push('/chat');
  };

  useEffect(() => {
    let mounted = true;

    api.getDiscoveryActions().then((response) => {
      if (!mounted || !response.success) return;
      setActions(response.data);
    });

    api.getLabs().then((response) => {
      if (!mounted || !response.success) return;
      setLabs(response.data);
    });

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
      50,
    ).then((response) => {
      if (!mounted || !response.success) return;
      const sorted = [...response.data].sort((a, b) => {
        if (a.isFeatured !== b.isFeatured) return Number(b.isFeatured) - Number(a.isFeatured);
        if (a.isTrending !== b.isTrending) return Number(b.isTrending) - Number(a.isTrending);
        return b.rating - a.rating;
      });
      setFeaturedModels(sorted.slice(0, 8));
    });

    return () => {
      mounted = false;
    };
  }, []);

  const launchDiscovery = async (payload: {
    query?: string;
    action?: string;
    source?: string;
    attachments?: Array<{ type: string; name?: string }>;
  }) => {
    setResolving(true);
    try {
      const response = await api.resolveDiscovery(payload);
      const prompt = response.data.prompt || payload.query || payload.action || '';
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem('nexusai:discovery-prompt', prompt);
        window.sessionStorage.setItem('nexusai:discovery-source', payload.source || 'landing');
        window.sessionStorage.setItem('nexusai:discovery-route', response.data.route || '/get-started');
      }

      setDiscoveryResult({
        title: response.data.title,
        summary: response.data.summary,
        prompt,
        route: response.data.route || '/get-started',
        intent: response.data.intent,
        suggestedModels: response.data.suggestedModels || [],
      });
    } finally {
      setResolving(false);
    }
  };

  const handleSearch = () => {
    const trimmed = searchValue.trim();
    if (!trimmed) return;
    openChatHub(
      trimmed,
      'landing-search',
      attachedFiles.map((item) => ({ type: item.type, name: item.name })),
    );
  };

  const handleAction = (action: DiscoveryAction) => {
    launchDiscovery({
      query: action.prompt,
      action: action.label,
      source: 'quick-action',
      attachments: attachedFiles.map((item) => ({ type: item.type, name: item.name })),
    });
  };

  const handleVoice = () => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      return;
    }

    const recognition = new SR();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results as any)
        .map((result: any) => result[0].transcript)
        .join('');
      setSearchValue(transcript);
      if (event.results[event.results.length - 1]?.isFinal) {
        setVoiceOn(false);
        openChatHub(
          transcript,
          'landing-voice',
          attachedFiles.map((item) => ({ type: item.type, name: item.name })),
        );
      }
    };
    recognition.onend = () => setVoiceOn(false);
    setVoiceOn(true);
    recognition.start();
  };

  const handleFilePick = (file: File | undefined, type: 'file' | 'image') => {
    if (!file) return;
    setAttachedFiles((current) => [...current, { type, name: file.name }]);
    const prompt = type === 'image'
      ? `What can I do with this image: "${file.name}"?`
      : `Help me analyze this document: "${file.name}"`;
    setSearchValue(prompt);
    openChatHub(prompt, type === 'image' ? 'landing-image-upload' : 'landing-document-upload', [{ type, name: file.name }]);
  };

  return (
    <div className="min-h-[calc(100vh-73px)] bg-transparent">
      <div className="relative min-h-[calc(100vh-73px)] overflow-hidden">
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(24,22,19,0.08)_1px,transparent_1px)] [background-size:26px_26px]" />
        <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,rgba(37,99,166,0.16),transparent_58%)]" />
        <div className="absolute left-[-8rem] top-28 h-56 w-56 rounded-full bg-[rgba(44,106,98,0.1)] blur-3xl" />
        <div className="absolute right-[-6rem] top-40 h-64 w-64 rounded-full bg-[rgba(37,99,166,0.1)] blur-3xl" />

        <main className="relative mx-auto flex min-h-[calc(100vh-73px)] w-full max-w-[1320px] flex-col items-center px-4 py-6 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="flex w-full flex-1 flex-col items-center justify-start pt-6 md:pt-8"
          >
            {/* <header className="mb-6 flex w-full items-center justify-between rounded-full border border-[#ECEAE4] bg-white/75 px-4 py-3 backdrop-blur-md md:px-5">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#2563A6] text-white shadow-sm">
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current">
                    <path d="M12 3 21 12 12 21 3 12Z" />
                  </svg>
                </div>
                <span className="font-['Syne'] text-xl font-bold tracking-[-0.03em] text-[#1C1A16]">
                  NexusAI
                </span>
              </div>

              <nav className="hidden items-center gap-8 text-sm text-[#5A5750] md:flex">
                {featurePills.map((item, index) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => router.push(index === 0 ? '/chat' : index === 1 ? '/marketplace' : index === 2 ? '/research' : '/agents')}
                    className="transition hover:text-[#1C1A16]"
                  >
                    {item}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => router.push('/login')}
                  className="rounded-full border border-[#ECEAE4] bg-white px-4 py-2 text-sm font-medium text-[#1C1A16] shadow-sm transition hover:border-[#2563A6]/30 hover:text-[#2563A6]"
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => router.push('/get-started')}
                  className="rounded-full bg-gradient-to-r from-[#2563A6] to-[#1F4F85] px-5 py-2 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(37,99,166,0.25)] transition hover:-translate-y-0.5"
                >
                  Get Started →
                </button>
              </div>
            </header> */}

            <section className="flex w-full flex-1 flex-col items-center justify-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[color:var(--line)] bg-[rgba(255,253,249,0.9)] px-4 py-1.5 text-xs font-medium text-[color:var(--text2)] shadow-[0_10px_24px_rgba(24,22,19,0.06)]">
                <span className="h-2 w-2 rounded-full bg-[#2E9E5B]" />
                {t('landing.badge')}
              </div>

              <div className="max-w-[1040px] text-center">
                <h1 className="mx-auto max-w-[980px] font-['Syne'] text-[clamp(3.3rem,7vw,6.9rem)] font-bold leading-[0.92] tracking-[-0.06em] text-[#1C1A16]">
                  {t('landing.title.pre')}{' '}
                  <span className="text-[color:var(--accent)]">
                    {t('landing.title.highlight')}
                  </span>
                  <br />
                  {t('landing.title.post')}
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[color:var(--text2)] md:text-lg">
                  {t('landing.subtitle')}
                </p>
              </div>

              <div className="mt-12 w-full max-w-[900px] rounded-[2rem] border border-[color:var(--line)] bg-[rgba(255,253,249,0.94)] px-3 py-3 shadow-[0_24px_60px_rgba(24,22,19,0.09)] backdrop-blur-md">
                <div className="flex flex-col gap-3 md:flex-row md:items-center">
                  <div className="flex flex-1 items-center gap-3 rounded-[1.5rem] px-3 py-2">
                    <Search className="h-4.5 w-4.5 text-[#9E9B93]" />
                    <input
                      type="text"
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSearch();
                        }
                      }}
                      placeholder={t('landing.inputPlaceholder')}
                      className="w-full border-0 bg-transparent text-[15px] text-[#1C1A16] outline-none placeholder:text-[#9E9B93]"
                    />
                    <div className="hidden h-6 w-px bg-[color:var(--line)] md:block" />
                    <button type="button" onClick={handleVoice} className={`hidden text-[#9E9B93] transition hover:text-[#1C1A16] md:inline-flex ${voiceOn ? 'text-[color:var(--accent)]' : ''}`}>
                      <Mic className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => launchDiscovery({ query: searchValue || t('landing.searchIconPrompt'), source: 'search-icon' })} className="hidden text-[#9E9B93] transition hover:text-[#1C1A16] md:inline-flex">
                      <MessageSquareText className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="hidden text-[#9E9B93] transition hover:text-[#1C1A16] md:inline-flex">
                      <FileText className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => imageInputRef.current?.click()} className="hidden text-[#9E9B93] transition hover:text-[#1C1A16] md:inline-flex">
                      <ImageIcon className="h-4 w-4" />
                    </button>
                    <input ref={fileInputRef} type="file" hidden accept=".pdf,.doc,.docx,.txt,.csv" onChange={(e) => handleFilePick(e.target.files?.[0], 'file')} />
                    <input ref={imageInputRef} type="file" hidden accept="image/*" onChange={(e) => handleFilePick(e.target.files?.[0], 'image')} />
                  </div>

                  <button
                    type="button"
                    onClick={handleSearch}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--accent),#3d86c7)] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(37,99,166,0.24)] transition hover:translate-y-[-1px] hover:shadow-[0_18px_34px_rgba(37,99,166,0.28)]"
                  >
                    {resolving ? <Sparkles className="h-4 w-4 animate-pulse" /> : <Search className="h-4 w-4" />}
                    {resolving ? t('landing.finding') : t('common.chat')}
                  </button>
                </div>
              </div>

              {discoveryResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-4 w-full max-w-[860px] rounded-[28px] border border-[rgba(37,99,166,0.18)] bg-[linear-gradient(180deg,#f8fbff,#f1f7fb)] p-4 shadow-[0_16px_34px_rgba(37,99,166,0.08)]"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--accent)]">
                        {t('landing.discoveryResult')}
                      </div>
                      <div className="mt-1 font-['Syne'] text-xl font-bold tracking-[-0.03em] text-[#1C1A16]">
                        {discoveryResult.title}
                      </div>
                      <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5A5750]">
                        {discoveryResult.summary}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        onClick={() => router.push(discoveryResult.route)}
                        className="inline-flex items-center justify-center rounded-full bg-[color:var(--accent)] px-4 py-2 text-sm font-semibold text-white"
                      >
                        {t('common.continue')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDiscoveryResult(null)}
                        className="inline-flex items-center justify-center rounded-full border border-[#ECEAE4] bg-white px-4 py-2 text-sm font-semibold text-[#5A5750]"
                      >
                        {t('common.dismiss')}
                      </button>
                    </div>
                  </div>
                  <div className="mt-4 rounded-2xl border border-[#ECEAE4] bg-white p-4">
                    <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">{t('landing.suggestedPrompt')}</div>
                    <p className="mt-2 text-sm leading-6 text-[#1C1A16]">{discoveryResult.prompt}</p>
                    {discoveryResult.suggestedModels.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {discoveryResult.suggestedModels.slice(0, 4).map((model) => (
                          <span
                            key={model.id}
                            className="rounded-full border border-[#ECEAE4] bg-[#F9F7F3] px-3 py-1 text-xs text-[#5A5750]"
                          >
                            {model.name} · {model.org}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              <div className="mt-10 grid w-full max-w-[900px] grid-cols-2 gap-3 md:grid-cols-6">
                {actions.map((action) => {
                  const iconMap: Record<string, ElementType> = {
                    image: ImageIcon,
                    audio: Mic,
                    video: Video,
                    slides: Presentation,
                    infographic: ChartColumn,
                    quiz: CircleHelp,
                    flashcards: Layers3,
                    mindmap: Brain,
                    data: Search,
                    write: PenLine,
                    code: Wand2,
                    document: FileText,
                  };
                  const Icon = iconMap[action.intent] ?? Sparkles;

                  return (
                    <button
                      key={action.label}
                      type="button"
                      onClick={() => handleAction(action)}
                      className="group rounded-[24px] border border-[color:var(--line)] bg-[rgba(255,253,249,0.94)] px-3 py-4 text-center shadow-[0_12px_26px_rgba(24,22,19,0.05)] transition hover:-translate-y-1 hover:border-[rgba(37,99,166,0.28)] hover:bg-[#f7fbff]"
                    >
                      <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(37,99,166,0.08)] text-[color:var(--accent)] transition group-hover:bg-[rgba(37,99,166,0.14)]">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div className="text-[0.86rem] font-semibold leading-5 text-[#1C1A16]">
                        {action.label}
                      </div>
                      <div className="mt-1 text-[0.68rem] leading-4 text-[#9E9B93]">
                        {action.sub}
                      </div>
                    </button>
                  );
                })}
              </div>

              {attachedFiles.length > 0 && (
                <div className="mt-6 flex w-full max-w-[900px] flex-wrap gap-2">
                  {attachedFiles.map((item, index) => (
                    <div key={`${item.name}-${index}`} className="inline-flex items-center gap-2 rounded-full border border-[#ECEAE4] bg-white px-3 py-1.5 text-sm text-[#5A5750]">
                      <span>{item.type === 'image' ? '🖼' : '📄'}</span>
                      {item.name}
                      <button
                        type="button"
                        onClick={() => setAttachedFiles((current) => current.filter((_, i) => i !== index))}
                        className="text-[#9E9B93] transition hover:text-[#2563A6]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <section className="mt-20 w-full">
                <div className="mb-8 flex items-end justify-between gap-4">
                  <div>
                    <h2 className="font-['Syne'] text-3xl font-bold tracking-[-0.04em] text-[#1C1A16]">
                      Browse by AI Lab
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => router.push('/marketplace')}
                    className="text-sm font-medium text-[#2563A6] transition hover:text-[#1F4F85]"
                  >
                    See all labs →
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 xl:grid-cols-9">
                  {labs.map((lab) => (
                    <button
                      key={lab.id}
                      type="button"
                      onClick={() => router.push('/marketplace')}
                      className="group rounded-[20px] border border-[color:var(--line)] bg-[rgba(250,246,240,0.88)] px-3 py-5 text-center shadow-[0_10px_22px_rgba(24,22,19,0.04)] transition hover:-translate-y-1 hover:border-[rgba(184,104,61,0.35)] hover:bg-[#fff8f1]"
                    >
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm transition group-hover:scale-105">
                        {lab.icon}
                      </div>
                      <div className="text-[0.96rem] font-semibold leading-5 text-[#1C1A16]">{lab.name}</div>
                      <div className="mt-1 text-[0.72rem] leading-4 text-[#9E9B93]">
                        {typeof lab.modelCount === 'number' ? `${lab.modelCount} models` : 'Models available'}
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              <section className="mt-20 w-full pb-8">
                <div className="mb-8 flex items-end justify-between gap-4">
                  <div>
                    <h2 className="font-['Syne'] text-3xl font-bold tracking-[-0.04em] text-[#1C1A16]">
                      Featured Models
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => router.push('/marketplace')}
                    className="text-sm font-medium text-[#2563A6] transition hover:text-[#1F4F85]"
                  >
                    Browse all 525 →
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {featuredModels.map((model) => (
                    <button
                      key={model.id}
                      type="button"
                      onClick={() => launchDiscovery({ query: `Tell me about ${model.name}`, action: model.name, source: 'featured-model' })}
                      className="group rounded-[30px] border border-[color:var(--line)] bg-[rgba(255,253,249,0.96)] p-5 text-left shadow-[0_14px_30px_rgba(24,22,19,0.06)] transition hover:-translate-y-1 hover:border-[rgba(184,104,61,0.35)] hover:shadow-[0_18px_40px_rgba(24,22,19,0.08)]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${model.bg}`}>
                            {model.icon}
                          </div>
                          <div>
                            <div className="text-base font-semibold text-[#1C1A16]">{model.name}</div>
                            <div className="text-sm text-[#9E9B93]">{model.org}</div>
                          </div>
                        </div>
                        {model.badge ? (
                          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${model.badgeClass || 'bg-[#EFF6FF] text-[#2563A6]'}`}>
                            {model.badge}
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-4 min-h-[54px] text-sm leading-6 text-[#5A5750]">
                        {model.desc}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {model.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-[#EAF0FF] px-3 py-1 text-[0.72rem] font-medium text-[#3562D6]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 border-t border-[#ECEAE4] pt-4">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-1 text-[#5A5750]">
                            <span className="text-[#F59E0B]">★★★★</span>
                            <span>{model.rating.toFixed(1)} ({model.reviews.toLocaleString()})</span>
                          </div>
                          <div className="font-medium text-[#0A7C6A]">{model.price}</div>
                        </div>
                        <div className="mt-4 flex items-center justify-end text-sm font-medium text-[#2563A6]">
                          Try →
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              <div className="mt-8 text-center text-sm text-[#9E9B93]">
                Or scroll down to explore featured models and labs.
              </div>
            </section>
          </motion.div>
        </main>
      </div>
    </div>
  );
}

