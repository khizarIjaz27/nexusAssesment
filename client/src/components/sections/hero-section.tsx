'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Brain,
  Code2,
  FileText,
  ImageIcon,
  Mic,
  Search,
  Sparkles,
} from 'lucide-react';

const quickActions = [
  { icon: ImageIcon, label: 'Create image', prompt: 'Help me create a marketing image' },
  { icon: Mic, label: 'Generate audio', prompt: 'Help me generate audio for my project' },
  { icon: Code2, label: 'Code generation', prompt: 'I need help with code generation and debugging' },
  { icon: FileText, label: 'Document analysis', prompt: 'Help me analyse documents and extract key information' },
  { icon: Brain, label: 'AI agents', prompt: 'I want to build an AI agent for workflow automation' },
  { icon: Sparkles, label: 'Just exploring', prompt: 'I am just exploring what AI can do' },
];

const featuredLabs = ['OpenAI', 'Anthropic', 'Google DeepMind', 'xAI', 'Meta', 'Mistral'];

export function HeroSection() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const submitQuery = () => {
    const trimmed = query.trim();

    if (trimmed) {
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem('nexusai:get-started-prompt', trimmed);
      }
      router.push('/chat');
      return;
    }

    router.push('/get-started');
  };

  const launchQuickPrompt = (prompt: string) => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('nexusai:get-started-prompt', prompt);
    }
    router.push('/chat');
  };

  return (
    <section className="relative overflow-hidden bg-[#F4F2EE]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(200,98,46,0.14),transparent_38%),linear-gradient(180deg,#F4F2EE_0%,#F8F6F2_54%,#ECEAE4_100%)]" />
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(28,26,22,0.12)_1px,transparent_1px)] [background-size:28px_28px]" />

      <div className="relative container mx-auto px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="text-center"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1C1A16]/10 bg-white/85 px-4 py-2 text-sm font-medium text-[#5A5750] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#2E9E5B]" />
              525 models live · updated daily
            </div>

            <h1 className="mx-auto max-w-4xl text-5xl leading-tight font-semibold tracking-tight text-[#1C1A16] md:text-7xl">
              Find your perfect <span className="text-[#C8622E]">AI model</span>
              <br />
              with guided discovery
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#5A5750] md:text-xl">
              You do not need to know AI jargon. Tell NexusAI what you want to build,
              write, analyse, or automate and we will guide you to the right model.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
            className="mx-auto mt-10 max-w-4xl rounded-[32px] border border-[#1C1A16]/10 bg-white/90 p-4 shadow-[0_24px_90px_rgba(28,26,22,0.08)] backdrop-blur"
          >
            <div className="flex flex-col gap-4 rounded-[24px] border border-[#1C1A16]/10 bg-[#FCFBF8] p-4 md:p-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div className="flex flex-1 items-center gap-3 rounded-full border border-[#1C1A16]/10 bg-white px-4 py-3 shadow-sm">
                  <Search className="h-5 w-5 text-[#9E9B93]" />
                  <input
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        submitQuery();
                      }
                    }}
                    placeholder="Click here and type anything, or just say hi"
                    className="w-full border-0 bg-transparent text-[15px] text-[#1C1A16] outline-none placeholder:text-[#9E9B93]"
                  />
                </div>

                <div className="flex items-center gap-2 self-end md:self-auto">
                  <button
                    type="button"
                    onClick={() => router.push('/get-started')}
                    className="rounded-full border border-[#1C1A16]/10 bg-white px-4 py-3 text-sm font-medium text-[#5A5750] transition hover:border-[#C8622E]/40 hover:text-[#C8622E]"
                  >
                    Guided setup
                  </button>
                  <button
                    type="button"
                    onClick={submitQuery}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C8622E] to-[#A34D1E] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(200,98,46,0.28)] transition hover:-translate-y-0.5"
                  >
                    Let&apos;s go
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                <div className="rounded-2xl border border-[#C8622E]/15 bg-[linear-gradient(135deg,#FFF7F2,white)] p-4 text-left">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#C8622E] text-white">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-[#1C1A16]">Start in plain English</h3>
                  <p className="mt-2 text-sm leading-6 text-[#5A5750]">
                    Tell us what you need. We translate it into the right prompt and workflow.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#1E4DA8]/12 bg-[linear-gradient(135deg,#F6F8FF,white)] p-4 text-left">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1E4DA8] text-white">
                    <Bot className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-[#1C1A16]">Compare leading labs</h3>
                  <p className="mt-2 text-sm leading-6 text-[#5A5750]">
                    Explore top models from OpenAI, Anthropic, Google, xAI, Meta, and more.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#0A5E49]/12 bg-[linear-gradient(135deg,#F2FCF8,white)] p-4 text-left">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0A5E49] text-white">
                    <Brain className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-[#1C1A16]">Move from prompt to product</h3>
                  <p className="mt-2 text-sm leading-6 text-[#5A5750]">
                    Discover the model, refine the use case, then continue into Chat Hub or Agents.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-5xl"
          >
            <div className="flex flex-wrap items-center justify-center gap-3">
              {quickActions.map(({ icon: Icon, label, prompt }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => launchQuickPrompt(prompt)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1C1A16]/10 bg-white px-4 py-3 text-sm font-medium text-[#5A5750] shadow-sm transition hover:-translate-y-0.5 hover:border-[#C8622E]/30 hover:bg-[#FFF7F2] hover:text-[#C8622E]"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.28 }}
            className="mt-12 grid gap-4 md:grid-cols-4"
          >
            {[
              { value: '525+', label: 'AI models' },
              { value: '82K', label: 'Builders exploring' },
              { value: '28', label: 'Labs tracked' },
              { value: '4.8★', label: 'Average rating' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-[28px] border border-[#1C1A16]/8 bg-white/80 px-6 py-5 text-center shadow-sm"
              >
                <p className="text-4xl font-semibold text-[#1C1A16]">{stat.value}</p>
                <p className="mt-1 text-sm text-[#9E9B93]">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm text-[#9E9B93]">
            <span className="font-medium uppercase tracking-[0.24em] text-[#5A5750]">Featured labs</span>
            {featuredLabs.map((lab) => (
              <span
                key={lab}
                className="rounded-full border border-[#1C1A16]/8 bg-white/80 px-3 py-1.5"
              >
                {lab}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
