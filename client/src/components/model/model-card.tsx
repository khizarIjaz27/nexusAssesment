'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Badge } from '../ui/badge';
import { StarRating } from '../ui/star-rating';
import { Tag } from '../ui/tag';
import { Model } from '@/lib/types';
import * as api from '@/lib/api';

export interface ModelCardProps {
  model: Model;
}

export function ModelCard({ model }: ModelCardProps) {
  const router = useRouter();

  const handleModelClick = async () => {
    const response = await api.getModelById(model.id);
    if (response.success) {
      router.push(`/marketplace?model=${model.id}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="relative group h-full"
    >
      <motion.div
        whileHover={{ boxShadow: '0 24px 48px rgba(20, 33, 61, 0.12)' }}
        className={`
          flex h-full flex-col overflow-hidden rounded-[30px] border border-[color:var(--line)]
          bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,251,255,0.94))]
          transition-all duration-300
          ${model.isFeatured ? 'ring-2 ring-[#2563A6]/20' : ''}
        `}
      >
        <div className="h-1 w-full bg-[linear-gradient(90deg,#2563A6,#3D86C7,#6AA9D8)] opacity-80" />

        <div className="relative p-5 pb-4">
          {model.badge && model.badgeClass && (
            <Badge
              variant={
                model.badgeClass === 'badge-hot'
                  ? 'hot'
                  : model.badgeClass === 'badge-new'
                    ? 'new'
                    : model.badgeClass === 'badge-beta'
                      ? 'beta'
                      : 'open'
              }
              size="sm"
              className="absolute right-5 top-5 shadow-sm"
            >
              {model.badge}
            </Badge>
          )}

          <div onClick={handleModelClick} className="cursor-pointer pr-20 interactive">
            <div className="flex items-start gap-3.5">
              <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl text-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] ${model.bg}`}>
                {model.icon}
              </div>

              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-[rgba(37,99,166,0.08)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#2563A6]">
                  <Sparkles className="h-3 w-3" />
                  {model.org}
                </span>

                <div className="mt-2 flex items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-['Syne'] text-[1.35rem] font-bold tracking-[-0.04em] text-[#1C1A16]">
                      {model.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#8B8274]">{model.lab}</p>
                  </div>

                  {model.isTrending && !model.badge && (
                    <Badge variant="hot" size="sm" className="shadow-sm">
                      Hot
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-4 min-h-[72px] text-sm leading-6 text-[#5A5750] line-clamp-3">
              {model.desc}
            </p>
          </div>
        </div>

        <div className="px-5">
          <div className="flex flex-wrap gap-2">
            {model.tags.slice(0, 4).map((tag) => (
              <Tag key={tag} variant="blue" size="sm" className="border-[#C9D9EC] bg-[#F3F8FC] text-[#315D92]">
                {tag}
              </Tag>
            ))}
          </div>
        </div>

        <div className="mt-auto border-t border-[color:var(--line)] bg-[rgba(255,255,255,0.76)] px-5 pb-5 pt-4 backdrop-blur-sm">
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <StarRating rating={model.rating} size="sm" />
                <span className="text-sm font-semibold text-[#3D3A34]">{model.rating.toFixed(1)}</span>
                <span className="text-sm text-[#9E9B93]">({model.reviews.toLocaleString()})</span>
              </div>
              <p className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[#0E6A5A]">{model.price}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.08em] text-[#9E9B93]">Pricing snapshot</p>
            </div>

            <div className="flex items-center gap-2">
              <button className="rounded-full border border-[color:var(--line)] bg-white px-4 py-2.5 text-xs font-semibold text-[#5A5750] shadow-sm interactive hover:border-[#2563A6]/30 hover:text-[#2563A6]">
                How to Use
              </button>
              <button className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#2563A6,#3D86C7)] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_12px_24px_rgba(37,99,166,0.22)] interactive">
                View Details
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
