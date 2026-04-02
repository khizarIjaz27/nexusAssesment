'use client';

import { useRouter } from 'next/navigation';

export interface FooterStripProps {
  className?: string;
}

export function FooterStrip({ className = '' }: FooterStripProps) {
  const router = useRouter();

  const links = [
    { name: 'Models', path: '/marketplace' },
    { name: 'Research', path: '/research' },
    { name: 'API', path: '/api' },
    { name: 'Privacy', path: '/privacy' },
    { name: 'Terms', path: '/terms' },
  ];

  return (
    <footer className={`bg-[#1C1A16] text-white ${className}`}>
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-[#2563A6] flex items-center justify-center">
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

          <div className="flex flex-wrap items-center gap-6">
            {links.map((link) => (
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

        <div className="pt-6 border-t border-[#2E2C28] text-center text-[#9E9B93] text-xs">
          <p>© 2026 NexusAI. All AI model data is updated daily from official sources.</p>
        </div>
      </div>
    </footer>
  );
}

