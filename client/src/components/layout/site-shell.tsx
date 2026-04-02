"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/providers/language-provider";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const { language, setLanguage, t, languages, direction } = useLanguage();
  const selectedLanguage = languages.find((item) => item.code === language) ?? languages[0];

  const navLinks = [
    { name: t("nav.chatHub"), path: "/chat" },
    { name: t("nav.marketplace"), path: "/marketplace" },
    { name: t("nav.agents"), path: "/agents" },
    { name: t("nav.research"), path: "/research" },
  ];

  const footerLinks = [
    { name: t("nav.models"), path: "/marketplace" },
    { name: t("nav.research"), path: "/research" },
    { name: t("nav.api"), path: "/api" },
    { name: t("nav.privacy"), path: "/privacy" },
    { name: t("nav.terms"), path: "/terms" },
  ];

  return (
    <div className="min-h-screen flex flex-col" dir={direction}>
      <header className="sticky top-0 z-50 border-b border-[color:var(--line)] bg-[rgba(255,253,249,0.82)] backdrop-blur-14px">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => router.push("/")}
              className="flex items-center gap-2"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[linear-gradient(135deg,#1e1b18,#4a443c)] text-white shadow-[0_10px_20px_rgba(24,22,19,0.18)]">
                AI
              </div>
              <span className="text-xl font-bold font-['Syne'] text-[#1C1A16]">
                NexusAI
              </span>
            </button>

            <nav className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => router.push(link.path)}
                  className="font-medium text-[#5A5750] interactive hover:text-[#1C1A16]"
                >
                  {link.name}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <div className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setIsLangDropdownOpen((open) => !open)}
                  className="flex items-center gap-2 rounded-xl border border-[color:var(--line)] bg-[rgba(255,255,255,0.78)] px-3 py-1.5 shadow-sm interactive hover:border-[color:var(--text3)]"
                >
                  <span className="text-sm font-medium">
                    {selectedLanguage.code.toUpperCase()}
                  </span>
                  <svg
                    className={`h-4 w-4 transition-transform ${isLangDropdownOpen ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {isLangDropdownOpen && (
                  <div className="absolute right-0 top-[calc(100%+0.5rem)] z-50 min-w-[220px] max-h-[min(70vh,28rem)] overflow-y-auto rounded-2xl border border-[color:var(--line)] bg-[rgba(255,253,249,0.98)] py-2 shadow-[0_22px_48px_rgba(24,22,19,0.14)] origin-top-right animate-fadeUp">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => {
                          setLanguage(lang.code);
                          setIsLangDropdownOpen(false);
                        }}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left interactive hover:bg-[#F4F2EE]"
                      >
                        <span className="font-medium">{lang.nativeName}</span>
                        {lang.code === selectedLanguage.code && (
                          <span className="ml-auto text-[color:var(--accent)]">OK</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => router.push("/login")}
                className="px-4 py-2 text-sm font-medium text-[color:var(--text2)] interactive hover:text-[color:var(--text)]"
              >
                {t("common.signIn")}
              </button>

              <button
                type="button"
                onClick={() => router.push("/get-started")}
                className="rounded-xl bg-[linear-gradient(135deg,var(--accent),#3d86c7)] px-5 py-2 font-medium text-white shadow-[0_12px_24px_rgba(37,99,166,0.24)] interactive hover:shadow-[0_16px_28px_rgba(37,99,166,0.28)]"
              >
                {t("common.getStarted")}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[linear-gradient(180deg,#1c1815,#141210)] text-white">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[color:var(--accent)] text-xs font-semibold text-white">
                AI
              </div>
              <span className="text-lg font-bold font-['Syne']">
                NexusAI Model Marketplace
              </span>
            </div>

            <div className="flex items-center gap-6">
              {footerLinks.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => router.push(link.path)}
                  className="text-sm font-medium text-[#9E9B93] interactive hover:text-white"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-[#2E2C28] pt-6 text-center text-sm text-[#9E9B93]">
            <p>{t("footer.copyright")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

