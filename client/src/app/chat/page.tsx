'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  FileText,
  Image as ImageIcon,
  MessageSquareText,
  Mic,
  Search,
  Sparkles,
  Wand2,
} from 'lucide-react';
import modelsData from '@/data/models.json';
import { Model } from '@/lib/types';
import { ChatBubble, type ChatBubbleProps } from '@/components/chat/chat-bubble';
import { FooterStrip } from '@/components/sections/footer-strip';
import * as api from '@/lib/api';
import { useLanguage } from '@/components/providers/language-provider';

type SpeechRecognitionResultLike = {
  0: {
    transcript: string;
  };
  isFinal?: boolean;
  length: number;
};

type SpeechRecognitionEventLike = {
  results: ArrayLike<SpeechRecognitionResultLike>;
};

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

type ToolMessage = ChatBubbleProps & {
  id: string;
};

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

function formatFileSize(size: number) {
  if (size >= 1024 * 1024) {
    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  }

  if (size >= 1024) {
    return `${Math.round(size / 1024)} KB`;
  }

  return `${size} B`;
}

function createMessage(message: Omit<ToolMessage, 'id' | 'timestamp'>): ToolMessage {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    timestamp: new Date(),
    ...message,
  };
}

export default function ChatPage() {
  const { t } = useLanguage();
  const featuredModel = useMemo(
    () => models.find((model) => model.isFeatured || model.isTrending) ?? models[0],
    [],
  );
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ToolMessage[]>([
    createMessage({
      role: 'assistant',
      content:
        t('chat.assistantWelcome'),
    }),
  ]);
  const [voiceMode, setVoiceMode] = useState<'idle' | 'voice' | 'transcript'>('idle');
  const [isSending, setIsSending] = useState(false);
  const documentInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const appendMessage = (nextMessage: ToolMessage) => {
    setMessages((prev) => [...prev, nextMessage]);
  };

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const storedPrompt =
      window.sessionStorage.getItem('nexusai:discovery-prompt')
      ?? window.sessionStorage.getItem('nexusai:get-started-prompt');
    const source = window.sessionStorage.getItem('nexusai:discovery-source');
    const rawAttachments = window.sessionStorage.getItem('nexusai:discovery-attachments');

    if (!storedPrompt) {
      return;
    }

    setMessage(storedPrompt);

    setMessages((current) => {
      if (current.some((entry) => entry.content === storedPrompt && entry.role === 'user')) {
        return current;
      }

      const attachments = rawAttachments
        ? (JSON.parse(rawAttachments) as Array<{ type: 'file' | 'image'; name?: string }>).map((item): NonNullable<ChatBubbleProps['attachments']>[number] => ({
            kind: item.type === 'image' ? 'image' : 'document',
            name: item.name ?? (item.type === 'image' ? 'Uploaded image' : 'Uploaded document'),
          }))
        : undefined;

      return [
        ...current,
        createMessage({
          role: 'user',
          content: storedPrompt,
          toolLabel: source ? `From ${source.replace(/-/g, ' ')}` : t('chat.fromLandingPage'),
          attachments,
        }),
      ];
    });

    window.sessionStorage.removeItem('nexusai:discovery-prompt');
    window.sessionStorage.removeItem('nexusai:discovery-source');
    window.sessionStorage.removeItem('nexusai:discovery-route');
    window.sessionStorage.removeItem('nexusai:discovery-attachments');
    window.sessionStorage.removeItem('nexusai:get-started-prompt');
  }, [t]);

  const speakReply = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const sendAssistantReply = async (
    payload: Parameters<typeof api.runChatTool>[0],
    toolLabel: string,
    afterReply?: (reply: string) => void,
  ) => {
    setIsSending(true);

    try {
      const response = await api.runChatTool(payload);
      const reply = response.data.reply;

      appendMessage(
        createMessage({
          role: 'assistant',
          content: reply,
          toolLabel,
          attachments: payload.mode === 'voice-to-voice'
            ? [
                {
                  kind: 'audio',
                  name: t('chat.voiceReplyName'),
                  mimeType: 'audio/speech',
                  sizeLabel: t('chat.replayAvailable'),
                  speechText: reply,
                },
              ]
            : undefined,
        }),
      );

      afterReply?.(reply);
    } finally {
      setIsSending(false);
    }
  };

  const handleSend = async (text?: string) => {
    const trimmed = (text ?? message).trim();
    if (!trimmed) return;

    appendMessage(
      createMessage({
        role: 'user',
        content: trimmed,
      }),
    );
    setMessage('');
    setIsSending(true);

    setTimeout(() => {
      appendMessage(
        createMessage({
          role: 'assistant',
          content:
            'I can help with that. If you want, I can compare models, explain tradeoffs, or recommend the best option for your task and budget.',
        }),
      );
      setIsSending(false);
    }, 650);
  };

  const startSpeechCapture = (mode: 'voice' | 'transcript') => {
    if (typeof window === 'undefined') {
      return;
    }

    const SpeechRecognitionApi = (window as Window & {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    }).SpeechRecognition
      ?? (window as Window & {
        SpeechRecognition?: SpeechRecognitionConstructor;
        webkitSpeechRecognition?: SpeechRecognitionConstructor;
      }).webkitSpeechRecognition;

    if (!SpeechRecognitionApi) {
      appendMessage(
        createMessage({
          role: 'assistant',
          content: t('chat.voiceBrowserSupport'),
          toolLabel: mode === 'voice' ? t('chat.voiceToVoice') : t('chat.audioToText'),
        }),
      );
      return;
    }

    setVoiceMode(mode);

    const recognition = new SpeechRecognitionApi();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.continuous = false;

    let transcript = '';

    recognition.onresult = (event) => {
      transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join(' ')
        .trim();
    };

    recognition.onerror = () => {
      setVoiceMode('idle');
      appendMessage(
        createMessage({
          role: 'assistant',
          content: t('chat.voiceCaptureError'),
          toolLabel: mode === 'voice' ? t('chat.voiceToVoice') : t('chat.audioToText'),
        }),
      );
    };

    recognition.onend = async () => {
      setVoiceMode('idle');

      if (!transcript) {
        return;
      }

      if (mode === 'voice') {
        appendMessage(
          createMessage({
            role: 'user',
            content: transcript,
            toolLabel: t('chat.voiceToVoice'),
          }),
        );

        await sendAssistantReply(
          {
            mode: 'voice-to-voice',
            transcript,
          },
          t('chat.voiceToVoice'),
          (reply) => {
            speakReply(reply);
          },
        );

        return;
      }

      setMessage(transcript);
      appendMessage(
        createMessage({
          role: 'user',
          content: transcript,
          toolLabel: t('chat.audioToText'),
        }),
      );

      await sendAssistantReply(
        {
          mode: 'voice-to-text',
          transcript,
        },
        t('chat.audioToText'),
      );
    };

    recognition.start();
  };

  const handleDocumentUpload = async (file: File | undefined) => {
    if (!file) return;

    appendMessage(
      createMessage({
        role: 'user',
        content: `${t('chat.uploadedDocument')}: ${file.name}`,
        toolLabel: t('chat.documentUpload'),
        attachments: [
          {
            kind: 'document',
            name: file.name,
            mimeType: file.type,
            sizeLabel: formatFileSize(file.size),
          },
        ],
      }),
    );

    await sendAssistantReply(
      {
        mode: 'document-upload',
        fileName: file.name,
        mimeType: file.type,
      },
      t('chat.documentUpload'),
    );
  };

  const handleImageUpload = async (file: File | undefined) => {
    if (!file) return;

    const url = URL.createObjectURL(file);

    appendMessage(
      createMessage({
        role: 'user',
        content: `${t('chat.addedImage')}: ${file.name}`,
        toolLabel: t('chat.addImage'),
        attachments: [
          {
            kind: 'image',
            name: file.name,
            url,
            mimeType: file.type,
            sizeLabel: formatFileSize(file.size),
          },
        ],
      }),
    );

    await sendAssistantReply(
      {
        mode: 'image-upload',
        fileName: file.name,
        mimeType: file.type,
      },
      t('chat.addImage'),
    );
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
            <div className="text-2xl font-bold tracking-[-0.03em] text-[#1C1A16] font-['Syne']">{t('chat.title')}</div>
            <div className="rounded-full border border-[#ECEAE4] bg-white px-3 py-1 text-sm text-[#5A5750]">
              {t('chat.headerBadge')}
            </div>
            <div className="ml-auto flex items-center gap-2 text-sm text-[#9E9B93]">
              <Sparkles className="h-4 w-4 text-[#2563A6]" />
              {featuredModel?.name ?? 'Featured model'}
            </div>
          </div>
        </div>

        <div className="flex min-h-0 flex-1">
          <aside className="hidden w-[258px] shrink-0 border-r border-[#ECEAE4] bg-white/90 px-4 py-5 xl:block xl:sticky xl:top-[73px] xl:h-[calc(100vh-73px)] xl:overflow-y-auto">
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">Models</p>
              <h2 className="mt-1 font-['Syne'] text-lg font-bold text-[#1C1A16]">{t('chat.pickAssistant')}</h2>
            </div>

            <div className="mb-4 rounded-full border border-[#ECEAE4] bg-[#F9F7F3] px-4 py-3">
              <div className="flex items-center gap-3">
                <Search className="h-4 w-4 text-[#9E9B93]" />
                <span className="text-sm text-[#9E9B93]">{t('chat.searchModels')}</span>
              </div>
            </div>

            <div className="space-y-2">
              {models.slice(0, 12).map((model) => (
                <button
                  key={model.id}
                  className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-all interactive ${
                    model.id === featuredModel?.id
                      ? 'border-[#2563A6] bg-[#EFF6FF]'
                      : 'border-[#ECEAE4] bg-white hover:border-[#2563A6]/30 hover:bg-[#FFF7F2]'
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

            <div className="mt-5 rounded-2xl border border-[#B7CCE3] bg-[#F3F8FC] p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#2563A6]">
                <Wand2 className="h-4 w-4" />
                {t('chat.toolActions')}
              </div>
              <p className="mt-1 text-sm leading-6 text-[#5A5750]">
                {t('chat.toolActionsDesc')}
              </p>
            </div>
          </aside>

          <main className="min-w-0 flex-1 border-x border-[#ECEAE4]">
            <div className="flex h-full flex-col">
              <div className="flex-1 overflow-y-auto px-4 py-5 md:px-6">
                <div className="mx-auto flex max-w-4xl flex-col gap-4">
                  <div className="rounded-[32px] border border-[#ECEAE4] bg-white p-6 shadow-[0_12px_40px_rgba(0,0,0,0.05)]">
                    <div className="mb-4 flex items-center justify-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#B7CCE3] bg-[#F3F8FC] text-[#2563A6]">
                        <Wand2 className="h-6 w-6" />
                      </div>
                    </div>
                    <h1 className="text-center font-['Syne'] text-3xl font-bold tracking-[-0.03em] text-[#1C1A16] md:text-4xl">
                      {t('chat.sectionTitle')}
                    </h1>
                    <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-7 text-[#5A5750]">
                      {t('chat.sectionHint')}
                    </p>

                    <div className="mt-6 rounded-[28px] border border-[#ECEAE4] bg-[#F9F7F3] p-4">
                      <div className="mb-3 text-sm font-semibold uppercase tracking-[0.08em] text-[#2563A6]">
                        {t('chat.whatWouldYouLike')}
                      </div>
                      <div className="grid gap-3 md:grid-cols-3">
                        {quickPrompts.map((prompt) => (
                          <button
                            key={prompt}
                            onClick={() => void handleSend(prompt)}
                            className="rounded-2xl border border-[#ECEAE4] bg-white p-4 text-left text-sm text-[#1C1A16] interactive hover:border-[#2563A6]/40 hover:bg-[#EFF6FF]"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 text-center text-sm text-[#9E9B93]">
                      {t('chat.voiceToolsVisible')}
                    </div>
                  </div>

                  {messages.map((msg) => (
                    <ChatBubble
                      key={msg.id}
                      role={msg.role}
                      content={msg.content}
                      timestamp={msg.timestamp}
                      toolLabel={msg.toolLabel}
                      attachments={msg.attachments}
                    />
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
                            void handleSend();
                          }
                        }}
                        placeholder={t('chat.placeholder')}
                        className="min-h-[48px] flex-1 resize-none border-none bg-transparent px-0 py-2 text-sm text-[#1C1A16] outline-none placeholder:text-[#9E9B93]"
                      />

                      <div className="mt-1 flex items-center gap-2 border-l border-[#E2DDD3] pl-3">
                        <button
                          type="button"
                          onClick={() => startSpeechCapture('voice')}
                          className={`rounded-full border bg-white p-2 interactive ${
                            voiceMode === 'voice'
                              ? 'border-[#2563A6] text-[#2563A6]'
                              : 'border-[#ECEAE4] text-[#9E9B93]'
                          }`}
                          title={t('chat.voiceToVoice')}
                        >
                          <Mic className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => startSpeechCapture('transcript')}
                          className={`rounded-full border bg-white p-2 interactive ${
                            voiceMode === 'transcript'
                              ? 'border-[#2563A6] text-[#2563A6]'
                              : 'border-[#ECEAE4] text-[#9E9B93]'
                          }`}
                          title={t('chat.audioToText')}
                        >
                          <MessageSquareText className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => documentInputRef.current?.click()}
                          className="rounded-full border border-[#ECEAE4] bg-white p-2 text-[#9E9B93] interactive"
                          title={t('chat.documentUpload')}
                        >
                          <FileText className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => imageInputRef.current?.click()}
                          className="rounded-full border border-[#ECEAE4] bg-white p-2 text-[#9E9B93] interactive"
                          title={t('chat.addImage')}
                        >
                          <ImageIcon className="h-4 w-4" />
                        </button>
                      </div>

                      <input
                        ref={documentInputRef}
                        type="file"
                        hidden
                        accept=".pdf,.doc,.docx,.txt,.csv,.ppt,.pptx"
                        onChange={(e) => {
                          void handleDocumentUpload(e.target.files?.[0]);
                          e.currentTarget.value = '';
                        }}
                      />
                      <input
                        ref={imageInputRef}
                        type="file"
                        hidden
                        accept="image/*"
                        onChange={(e) => {
                          void handleImageUpload(e.target.files?.[0]);
                          e.currentTarget.value = '';
                        }}
                      />

                      <button
                        onClick={() => void handleSend()}
                        disabled={!message.trim() || isSending}
                        className="mt-1 inline-flex h-11 items-center justify-center rounded-full bg-[#2563A6] px-4 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(37,99,166,0.24)] interactive disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <ArrowRight className="mr-2 h-4 w-4" />
                        {isSending ? t('common.working') : t('common.send')}
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2 text-xs text-[#9E9B93]">
                      <span className="rounded-full border border-[#ECEAE4] bg-white px-3 py-1.5">
                        1st icon: {t('chat.voiceToVoice')}
                      </span>
                      <span className="rounded-full border border-[#ECEAE4] bg-white px-3 py-1.5">
                        2nd icon: {t('chat.audioToText')}
                      </span>
                      <span className="rounded-full border border-[#ECEAE4] bg-white px-3 py-1.5">
                        3rd icon: {t('chat.documentUpload')}
                      </span>
                      <span className="rounded-full border border-[#ECEAE4] bg-white px-3 py-1.5">
                        4th icon: {t('chat.addImage')}
                      </span>
                    </div>
                  </div>
                </div>
              </footer>
            </div>
          </main>

          <aside className="hidden w-[302px] shrink-0 border-l border-[#ECEAE4] bg-white/90 px-4 py-5 xl:block xl:sticky xl:top-[73px] xl:h-[calc(100vh-73px)] xl:overflow-y-auto">
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">Active model</p>
              <h2 className="mt-1 font-['Syne'] text-lg font-bold text-[#1C1A16]">{t('chat.currentlySelected')}</h2>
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
                    {t('common.live')}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-[#5A5750]">{featuredModel.desc}</p>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="rounded-2xl border border-[#ECEAE4] bg-white p-3 text-center">
                    <div className="text-sm font-bold text-[#1C1A16]">{featuredModel.rating.toFixed(1)}*</div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[#9E9B93]">{t('chat.rating')}</div>
                  </div>
                  <div className="rounded-2xl border border-[#ECEAE4] bg-white p-3 text-center">
                    <div className="text-sm font-bold text-[#1C1A16]">{formatPrice(featuredModel.price)}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[#9E9B93]">{t('chat.price')}</div>
                  </div>
                  <div className="rounded-2xl border border-[#ECEAE4] bg-white p-3 text-center">
                    <div className="text-sm font-bold text-[#1C1A16]">{featuredModel.variations.length || 1}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[#9E9B93]">{t('chat.versions')}</div>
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
                  <button className="flex-1 rounded-full bg-[#2563A6] px-4 py-2.5 text-sm font-semibold text-white interactive">
                    {t('common.open')}
                  </button>
                  <button className="flex-1 rounded-full border border-[#ECEAE4] px-4 py-2.5 text-sm font-semibold text-[#5A5750] interactive">
                    {t('common.details')}
                  </button>
                </div>
              </div>
            )}

            <div className="mt-5 rounded-[28px] border border-[#ECEAE4] bg-white p-4">
              <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">{t('chat.howItWorks')}</div>
              <div className="mt-3 space-y-2 text-sm leading-6 text-[#5A5750]">
                <p>{t('chat.howVoice')}</p>
                <p>{t('chat.howText')}</p>
                <p>{t('chat.howUpload')}</p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <FooterStrip className="border-t border-[#2E2C28]" />
    </motion.div>
  );
}

