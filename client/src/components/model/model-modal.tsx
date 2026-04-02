'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Badge } from '../ui/badge';
import { StarRating } from '../ui/star-rating';
import { Tag } from '../ui/tag';
import { Model } from '@/lib/types';
import * as api from '@/lib/api';

export interface ModelModalProps {
  isOpen: boolean;
  onClose: () => void;
  modelId: string;
}

type TabType = 'overview' | 'specs' | 'updates' | 'how-to-use' | 'pricing' | 'agent-creation' | 'reviews';

export function ModelModal({ isOpen, onClose, modelId }: ModelModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [response, setResponse] = useState<{ success: boolean; data: Model | null } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (isOpen && !mounted) {
      setMounted(true);
      api.getModelById(modelId).then((res) => setResponse(res));
    }
  }, [isOpen, modelId, mounted]);

  if (!response?.success || !response.data) {
    return null;
  }

  const model = response.data;

  const tabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-[#5A5750] mb-1">Provider</p>
              <p className="text-[#1C1A16] font-medium">{model.org}</p>
            </div>
            <div>
              <p className="text-sm text-[#5A5750] mb-1">Type</p>
              <div className="flex flex-wrap gap-1">
                {model.types.map((type) => (
                  <Tag key={type} variant="accent" size="sm">
                    {type}
                  </Tag>
                ))}
              </div>
            </div>
          </div>
        );
      case 'specs':
        return (
          <div className="space-y-3">
            <div>
              <p className="text-sm text-[#5A5750] mb-1">Context Window</p>
              <p className="text-[#1C1A16] font-medium">{model.comparison?.context || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-[#5A5750] mb-1">Input Price</p>
              <p className="text-[#1C1A16] font-medium">{model.comparison?.input || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-[#5A5750] mb-1">Output Price</p>
              <p className="text-[#1C1A16] font-medium">{model.comparison?.output || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-[#5A5750] mb-1">Multimodal</p>
              <p className="text-[#1C1A16] font-medium">{model.comparison?.multimodal ? 'Yes' : 'No'}</p>
            </div>
            <div>
              <p className="text-sm text-[#5A5750] mb-1">Speed</p>
              <p className="text-[#1C1A16] font-medium">{model.comparison?.speed || 'N/A'}</p>
            </div>
          </div>
        );
      case 'updates':
        return (
          <div className="space-y-3">
            <div className="text-[#2563A6] text-sm font-medium mb-2">Latest Updates</div>
            <div className="text-[#5A5750] text-sm">Check back for new features and improvements.</div>
          </div>
        );
      case 'how-to-use':
        return (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => {
              const steps = [
                'Integrate API endpoint',
                'Set up authentication',
                'Handle streaming responses',
                'Implement error handling',
                'Add custom prompts',
              ];
              return (
                <div key={i} className="flex gap-3">
                  <span className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F4F2EE] text-[#2563A6] font-bold text-lg">
                    {i + 1}
                  </span>
                  <p className="text-sm text-[#5A5750] flex-1">{steps[i]}</p>
                </div>
              );
            })}
          </div>
        );
      case 'pricing':
        return (
          <div className="space-y-4">
            <div className="p-4 bg-[#E2F5EF] rounded-lg">
              <p className="text-[#0A5E49] font-bold mb-1">Pay-per-Use</p>
              <p className="text-3xl font-bold text-[#1C1A16]">${model.priceStart.toFixed(2)}/1M tokens</p>
            </div>
            <div className="p-4 bg-[#FDF5E0] rounded-lg">
              <p className="text-[#8A5A00] font-bold mb-1">Pro $49</p>
              <p className="text-xs text-[#5A5750]">Unlimited requests • Priority support</p>
            </div>
            <div className="p-4 bg-[#EFF6FF] rounded-lg border border-dashed border-[#2563A6]">
              <p className="text-[#2563A6] font-bold mb-1">Enterprise</p>
              <p className="text-xs text-[#5A5750]">Custom pricing • Dedicated support</p>
            </div>
          </div>
        );
      case 'agent-creation':
        return (
          <div className="space-y-4">
            {Array.from({ length: 6 }).map((_, i) => {
              const agentSteps = [
                'Define system prompt',
                'Select tools & capabilities',
                'Set conversation flow',
                'Configure tone & personality',
                'Test with sample queries',
                'Deploy to production',
              ];
              return (
                <div key={i} className="flex gap-3">
                  <span className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F4F2EE] text-[#2563A6] font-bold text-lg">
                    {i + 1}
                  </span>
                  <p className="text-sm text-[#5A5750] flex-1">{agentSteps[i]}</p>
                </div>
              );
            })}
          </div>
        );
      case 'reviews':
        return (
          <div className="space-y-4">
            <div className="p-4 bg-[#ECEAE4] rounded-lg mb-3">
              <div className="flex items-center gap-3 mb-2">
                <StarRating rating={model.rating} size="lg" />
                <span className="text-xl font-bold text-[#1C1A16]">{model.rating.toFixed(1)}</span>
              </div>
              <p className="text-sm text-[#5A5750]">{model.reviews} reviews</p>
            </div>
            <div className="h-2 bg-gradient-to-r from-[#ECEAE4] to-[#9E9B93] rounded-full"></div>
            <div className="space-y-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="p-3 bg-white rounded-lg">
                  <div className="flex items-start gap-2 mb-1">
                    <div className="w-10 h-10 rounded-full bg-[#F4F2EE] flex items-center justify-center text-lg">⭐</div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#1C1A16]">Excellent performance</p>
                      <p className="text-xs text-[#9E9B93]">"{i < model.rating ? 0.2 : 0.3}% faster than average"</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return <div>Select a tab</div>;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl border border-[#ECEAE4] overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-start justify-between p-6 border-b border-[#ECEAE4]">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl ${model.bg}`}>
                    {model.icon}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold font-['Syne'] text-[#1C1A16]">{model.name}</h2>
                    {model.badge && (
                      <Badge variant={model.badgeClass === 'badge-hot' ? 'hot' : model.badgeClass === 'badge-new' ? 'new' : 'open'} size="sm" className="ml-2">
                        {model.badge}
                      </Badge>
                    )}
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg text-[#9E9B93] hover:text-[#1C1A16] hover:bg-[#F4F2EE] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-[#ECEAE4]">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'specs', label: 'Specs' },
                  { id: 'updates', label: 'Updates' },
                  { id: 'how-to-use', label: 'How to Use' },
                  { id: 'pricing', label: 'Pricing' },
                  { id: 'agent-creation', label: 'Agent Creation' },
                  { id: 'reviews', label: 'Reviews' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabType)}
                    className={`flex-1 px-4 py-3 font-medium text-sm transition-colors relative ${
                      activeTab === tab.id ? 'text-[#2563A6]' : 'text-[#5A5750]'
                    }`}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="underline"
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        className="absolute bottom-0 left-0 h-0.5 bg-[#2563A6] rounded-t"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <div className="p-6 max-h-[500px] overflow-y-auto">
                {tabContent()}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

