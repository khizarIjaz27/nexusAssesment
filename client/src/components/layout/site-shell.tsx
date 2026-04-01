"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const languages = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "zh", name: "Chinese" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "ru", name: "Russian" },
  { code: "ar", name: "Arabic" },
  { code: "pt", name: "Portuguese" },
  { code: "it", name: "Italian" },
  { code: "nl", name: "Dutch" },
  { code: "hi", name: "Hindi" },
  { code: "tr", name: "Turkish" },
  { code: "pl", name: "Polish" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  const navLinks = [
    { name: "Chat Hub", path: "/chat" },
    { name: "Marketplace", path: "/marketplace" },
    { name: "Agents", path: "/agents" },
    { name: "Research", path: "/research" },
  ];

  const footerLinks = [
    { name: "Models", path: "/marketplace" },
    { name: "Research", path: "/research" },
    { name: "API", path: "/api" },
    { name: "Privacy", path: "/privacy" },
    { name: "Terms", path: "/terms" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 border-b border-[#ECEAE4] bg-[#F4F2EE]/90 backdrop-blur-14px">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => router.push("/")}
              className="flex items-center gap-2"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#C8622E] text-white">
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
                  className="flex items-center gap-2 rounded-lg border border-[#ECEAE4] px-3 py-1.5 interactive hover:border-[#9E9B93]"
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
                  <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-xl border border-[#ECEAE4] bg-white py-2 shadow-lg animate-fadeUp">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => {
                          setSelectedLanguage(lang);
                          setIsLangDropdownOpen(false);
                        }}
                        className="flex w-full items-center gap-3 px-4 py-2 interactive hover:bg-[#F4F2EE]"
                      >
                        <span className="font-medium">{lang.name}</span>
                        {lang.code === selectedLanguage.code && (
                          <span className="ml-auto text-[#C8622E]">OK</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => router.push("/login")}
                className="px-4 py-2 text-sm font-medium text-[#5A5750] interactive hover:text-[#1C1A16]"
              >
                Sign in
              </button>

              <button
                type="button"
                onClick={() => router.push("/get-started")}
                className="rounded-lg bg-gradient-to-r from-[#C8622E] to-[#E07C3C] px-5 py-2 font-medium text-white interactive hover:shadow-lg"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#1C1A16] text-white">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#C8622E] text-xs font-semibold text-white">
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
            <p>Copyright 2026 NexusAI. Model data is updated regularly.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
