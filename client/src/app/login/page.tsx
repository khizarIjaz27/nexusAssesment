'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { useAuthStore } from '@/lib/store';
import { useLanguage } from '@/components/providers/language-provider';

const demoCredentials = [
  { label: 'Builder', email: 'builder@nexusai.dev', password: 'password123' },
  { label: 'Product Lead', email: 'lead@nexusai.dev', password: 'password123' },
];

export default function LoginPage() {
  const { t } = useLanguage();
  const { login, register, loading, error, isAuthenticated, clearError, checkAuth } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showRegister, setShowRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    clearError();
  }, [clearError]);

  const canSubmit = useMemo(() => {
    const base = Boolean(email.trim() && password.trim());
    return showRegister ? base && Boolean(name.trim()) : base;
  }, [email, password, name, showRegister]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    if (showRegister) {
      await register(email.trim(), password.trim(), name.trim());
      return;
    }

    await login(email.trim(), password.trim());
  };

  return (
    <div className="min-h-[calc(100vh-73px)] bg-[#F4F2EE]">
      <div className="relative mx-auto flex min-h-[calc(100vh-73px)] max-w-[1360px] items-center px-4 py-8 md:px-6">
        <div className="absolute inset-0 opacity-55 [background-image:radial-gradient(rgba(28,26,22,0.08)_1px,transparent_1px)] [background-size:28px_28px]" />

        <div className="relative grid w-full gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="rounded-[36px] border border-[#ECEAE4] bg-white p-8 shadow-[0_18px_60px_rgba(0,0,0,0.06)] md:p-10"
          >
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#ECEAE4] bg-[#F9F7F3] px-3 py-1 text-xs text-[#5A5750]">
                  <Sparkles className="h-3.5 w-3.5 text-[#2563A6]" />
                  {t('login.backendEnabled')}
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {t('login.secureSession')}
                </div>
              </div>
            {isAuthenticated ? (
              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                {t('login.signedInNotice')}
              </div>
            ) : null}

            <div className="mt-8 max-w-xl">
              <h1 className="font-['Syne'] text-4xl font-bold tracking-[-0.05em] text-[#1C1A16] md:text-6xl">
                {t('login.title')}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[#5A5750] md:text-lg">
                {t('login.subtitle')}
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                t('login.keepChatHistory'),
                t('login.saveModelChoices'),
                t('login.accessSavedAgents'),
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[#ECEAE4] bg-[#F9F7F3] p-4 text-sm text-[#5A5750]"
                >
                  <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#2563A6]">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-[28px] border border-[#ECEAE4] bg-[#F9F7F3] p-4">
              <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">
                {t('login.demoAccounts')}
              </div>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {demoCredentials.map((demo) => (
                  <button
                    key={demo.label}
                    type="button"
                    onClick={() => {
                      setEmail(demo.email);
                      setPassword(demo.password);
                      setShowRegister(false);
                    }}
                    className="rounded-2xl border border-[#ECEAE4] bg-white p-4 text-left interactive hover:border-[#2563A6]/40 hover:bg-[#FFF7F2]"
                  >
                    <div className="text-sm font-semibold text-[#1C1A16]">{demo.label}</div>
                    <div className="mt-1 text-xs text-[#9E9B93]">{demo.email}</div>
                  </button>
                ))}
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-[36px] border border-[#ECEAE4] bg-white p-8 shadow-[0_18px_60px_rgba(0,0,0,0.06)] md:p-10"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">
                  {t('login.accountAccess')}
                </div>
                <h2 className="mt-1 font-['Syne'] text-2xl font-bold text-[#1C1A16]">
                  {showRegister ? t('login.createAccount') : t('login.welcomeBack')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowRegister((v) => !v)}
                className="rounded-full border border-[#ECEAE4] bg-[#F9F7F3] px-4 py-2 text-sm font-medium text-[#5A5750] interactive hover:border-[#2563A6]/30 hover:text-[#2563A6]"
              >
                {showRegister ? t('login.switchToSignIn') : t('login.needAccount')}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              {showRegister && (
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#1C1A16]">{t('login.name')}</span>
                  <div className="flex items-center gap-3 rounded-2xl border border-[#ECEAE4] bg-[#F9F7F3] px-4 py-3 focus-within:border-[#2563A6]">
                    <Sparkles className="h-4 w-4 text-[#9E9B93]" />
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      type="text"
                      placeholder={t('login.namePlaceholder')}
                      className="w-full border-0 bg-transparent text-sm text-[#1C1A16] outline-none placeholder:text-[#9E9B93]"
                    />
                  </div>
                </label>
              )}

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[#1C1A16]">{t('login.email')}</span>
                <div className="flex items-center gap-3 rounded-2xl border border-[#ECEAE4] bg-[#F9F7F3] px-4 py-3 focus-within:border-[#2563A6]">
                  <Mail className="h-4 w-4 text-[#9E9B93]" />
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    autoComplete="email"
                    placeholder={t('login.emailPlaceholder')}
                    className="w-full border-0 bg-transparent text-sm text-[#1C1A16] outline-none placeholder:text-[#9E9B93]"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[#1C1A16]">{t('login.password')}</span>
                <div className="flex items-center gap-3 rounded-2xl border border-[#ECEAE4] bg-[#F9F7F3] px-4 py-3 focus-within:border-[#2563A6]">
                  <LockKeyhole className="h-4 w-4 text-[#9E9B93]" />
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={showRegister ? 'new-password' : 'current-password'}
                    placeholder={t('login.passwordPlaceholder')}
                    className="w-full border-0 bg-transparent text-sm text-[#1C1A16] outline-none placeholder:text-[#9E9B93]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="text-[#9E9B93] transition hover:text-[#1C1A16]"
                    aria-label={showPassword ? t('login.hidePassword') : t('login.showPassword')}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </label>

              <div className="flex items-center justify-between gap-3 text-sm">
                <label className="flex items-center gap-2 text-[#5A5750]">
                  <input type="checkbox" className="h-4 w-4 accent-[#2563A6]" />
                  {t('login.rememberDevice')}
                </label>
                <button type="button" className="text-[#2563A6] hover:underline">
                  {t('login.forgotPassword')}
                </button>
              </div>

              {error ? (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {error}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={!canSubmit || loading}
                className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#2563A6] to-[#1F4F85] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(37,99,166,0.24)] interactive disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? t('login.pleaseWait') : showRegister ? t('login.createAccountCta') : t('common.signIn')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 rounded-[24px] border border-[#ECEAE4] bg-[#F9F7F3] p-4">
              <div className="text-sm font-semibold text-[#1C1A16]">{t('login.apiBackedFlow')}</div>
              <div className="mt-2 space-y-2 text-sm leading-6 text-[#5A5750]">
                <p>{t('login.flowStep1')}</p>
                <p>{t('login.flowStep2')}</p>
                <p>{t('login.flowStep3')}</p>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}

