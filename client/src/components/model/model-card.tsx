'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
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
      whileHover={{ y: -3 }}
      className="relative group h-full"
    >
      <motion.div
        whileHover={{ boxShadow: '0 10px 30px rgba(200, 98, 46, 0.1)' }}
        className={`
          bg-white rounded-[28px] border border-[#ECEAE4] overflow-hidden h-full flex flex-col
          ${model.isFeatured ? 'ring-2 ring-[#C8622E]/20' : ''}
          transition-all duration-300
        `}
      >
        <div className="relative p-4 pb-3">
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
              className="absolute right-4 top-4"
            >
              {model.badge}
            </Badge>
          )}

          <div onClick={handleModelClick} className="flex items-start gap-3 pr-20 interactive cursor-pointer">
            <div className={`w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center text-xl ${model.bg}`}>
              {model.icon}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-['Syne'] text-lg font-bold text-[#1C1A16]">
                    {model.name}
                  </h3>
                  <p className="text-sm text-[#9E9B93]">{model.org}</p>
                </div>
                {model.isTrending && !model.badge && (
                  <Badge variant="hot" size="sm">
                    🔥
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="px-4">
          <p className="min-h-[48px] text-sm leading-6 text-[#5A5750] line-clamp-2">
            {model.desc}
          </p>
        </div>

        <div className="px-4 mt-3">
          <div className="flex flex-wrap gap-1.5">
            {model.tags.slice(0, 4).map((tag) => (
              <Tag key={tag} variant="blue" size="sm">
                {tag}
              </Tag>
            ))}
          </div>
        </div>

        <div className="mt-auto px-4 pb-4 pt-4 border-t border-[#ECEAE4]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-1">
                <StarRating rating={model.rating} size="sm" />
                <span className="text-sm text-[#5A5750]">{model.rating.toFixed(1)}</span>
                <span className="text-sm text-[#9E9B93]">({model.reviews.toLocaleString()})</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#0A5E49]">{model.price}</p>
            </div>

            <div className="flex items-center gap-2">
              <button className="rounded-full border border-[#ECEAE4] px-3 py-2 text-xs font-medium text-[#5A5750] interactive">
                How to Use →
              </button>
              <button className="rounded-full bg-[#C8622E] px-3 py-2 text-xs font-medium text-white interactive">
                View Details
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
