'use client';

import './globals.css';
import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'pl', name: 'Polski', flag: '🇵🇱' },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'Chat Hub', path: '/chat' },
    { name: 'Marketplace', path: '/marketplace' },
    { name: 'Agents', path: '/agents' },
    { name: 'Discover New', path: '/discover' },
  ];

  const footerLinks = [
    { name: 'Models', path: '/models' },
    { name: 'Research', path: '/research' },
    { name: 'API', path: '/api' },
    { name: 'Privacy', path: '/privacy' },
    { name: 'Terms', path: '/terms' },
  ];

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-50 bg-[#F4F2EE]/92 backdrop-blur-14px border-b border-[#ECEAE4]">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-[#C8622E] flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
                <span className="text-xl font-bold font-['Syne']">NexusAI</span>
              </div>

              <nav className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => router.push(link.path)}
                    className="text-[#5A5750] hover:text-[#1C1A16] font-medium interactive"
                  >
                    {link.name}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-4">
                <div className="relative">
                  <button
                    onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#ECEAE4] hover:border-[#9E9B93] interactive"
                  >
                    <span className="text-lg">{selectedLanguage.flag}</span>
                    <span className="text-sm font-medium">{selectedLanguage.code.toUpperCase()}</span>
                    <svg
                      className={`w-4 h-4 transition-transform ${isLangDropdownOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isLangDropdownOpen && (
                    <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-[#ECEAE4] py-2 z-50 animate-fadeUp">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setSelectedLanguage(lang);
                            setIsLangDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2 flex items-center gap-3 hover:bg-[#F4F2EE] interactive"
                        >
                          <span className="text-lg">{lang.flag}</span>
                          <span className="font-medium">{lang.name}</span>
                          {lang.code === selectedLanguage.code && (
                            <span className="ml-auto text-[#C8622E]">✓</span>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => router.push('/login')}
                  className="px-4 py-2 text-sm font-medium text-[#5A5750] hover:text-[#1C1A16] interactive"
                >
                  Sign in
                </button>

                <button
                onClick={() => router.push('/get-started')}
                  className="px-5 py-2 bg-gradient-to-r from-[#C8622E] to-[#E07C3C] text-white font-medium rounded-lg hover:shadow-lg interactive"
                >
                  Get Started →
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        {pathname !== '/' && pathname !== '/chat' && pathname !== '/get-started' && (
          <footer className="bg-[#1C1A16] text-white">
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-[#C8622E] flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  </div>
                  <span className="text-lg font-bold font-['Syne']">NexusAI Model Marketplace</span>
                </div>

                <div className="flex items-center gap-6">
                  {footerLinks.map((link) => (
                    <button
                      key={link.name}
                      onClick={() => router.push(link.path)}
                      className="text-[#9E9B93] hover:text-white text-sm font-medium interactive"
                    >
                      {link.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#2E2C28] text-center text-[#9E9B93] text-sm">
                <p>© 2026 NexusAI. All AI model data is updated daily from official sources.</p>
              </div>
            </div>
          </footer>
        )}
      </body>
    </html>
  );
}
