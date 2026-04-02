'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import * as api from '@/lib/api';
import { ResearchItem } from '@/lib/types';
import { useLanguage } from '@/components/providers/language-provider';

export default function ResearchPage() {
  const { t } = useLanguage();
  const [researchItems, setResearchItems] = useState<ResearchItem[]>([]);
  const [loading, setLoading] = useState(false);

  const loadResearch = async () => {
    setLoading(true);
    const response = await api.getResearchFeed(1, 20);
    if (response.success) {
      setResearchItems(response.data);
    }
    setLoading(false);
  };

  useEffect(() => {
    void loadResearch();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-[#F4F2EE]"
    >
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold font-['Syne'] text-[#1C1A16] mb-2">
            {t('research.title')}
          </h1>
          <p className="text-[#5A5750] max-w-2xl mx-auto">
            {t('research.subtitle')}
          </p>
        </div>

        {/* Research items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {loading && researchItems.length === 0 ? (
            <div className="rounded-xl border border-[#ECEAE4] bg-white p-6 text-[#5A5750]">
              {t('research.loading')}
            </div>
          ) : null}
          {researchItems.map((item, index) => (
            <motion.a
              key={index}
              href="/chat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="block bg-white rounded-xl border border-[#ECEAE4] p-6 hover:shadow-lg hover:translate-y-[-2px] interactive"
            >
              {/* Date display */}
              <div className="flex items-center gap-2 mb-3">
                <div className="text-3xl font-bold text-[#2563A6]">
                  {new Date(item.date).getDate()}
                </div>
                <div>
                  <div className="text-sm text-[#5A5750]">
                    {new Date(item.date).toLocaleString('en-US', { month: 'short' })}
                  </div>
                </div>
              </div>

              {/* Org name */}
              <div className="mb-3">
                <p className="text-xs text-[#9E9B93] font-medium uppercase tracking-wide">
                  {item.org}
                </p>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold font-['Syne'] text-[#1C1A16] mb-2">
                {item.title}
              </h3>

              {/* Summary */}
              <p className="text-sm text-[#5A5750] leading-relaxed">
                {item.summary}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

