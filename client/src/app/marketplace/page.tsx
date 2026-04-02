'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Image as ImageIcon,
  Mic,
  Paperclip,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { ModelGrid } from '@/components/sections/model-grid';
import { SearchInput } from '@/components/ui/search-input';
import { Model, Lab } from '@/lib/types';
import * as api from '@/lib/api';
import { useLanguage } from '@/components/providers/language-provider';

const typeChips = [
  { label: 'All', value: 'all' },
  { label: 'Language', value: 'language' },
  { label: 'Vision', value: 'vision' },
  { label: 'Code', value: 'code' },
  { label: 'Image Gen', value: 'image' },
  { label: 'Audio', value: 'audio' },
  { label: 'Open Source', value: 'open' },
] as const;

const providerIds = ['OpenAI', 'Anthropic', 'Google', 'Meta', 'DeepSeek', 'Alibaba', 'xAI', 'Mistral', 'Cohere'];

const pricingFilters = [
  { id: 'pay', label: 'Pay-per-use' },
  { id: 'sub', label: 'Subscription' },
  { id: 'free', label: 'Free tier' },
  { id: 'ent', label: 'Enterprise' },
] as const;

const licenseFilters = [
  { id: 'open', label: 'Open weights' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'self', label: 'Self-host' },
  { id: 'api', label: 'API-first' },
] as const;

function modelMatchesType(model: Model, type: string) {
  if (type === 'all') return true;
  if (type === 'open') {
    return model.priceStart === 0 || /open/i.test(model.badge) || /open/i.test(model.desc);
  }
  if (type === 'audio') {
    return model.types.includes('audio') || model.types.includes('voice');
  }
  if (type === 'image') {
    return model.types.includes('image') || /image/i.test(model.tags.join(' '));
  }
  return model.types.includes(type);
}

function matchesPricing(model: Model, ids: string[]) {
  if (!ids.length) return true;
  const free = model.priceStart === 0;
  const pay = model.priceStart > 0 && model.priceStart < 1;
  const sub = model.priceStart >= 1 && model.priceStart < 5;
  const ent = model.priceStart >= 5;
  const map: Record<string, boolean> = {
    pay,
    sub,
    free,
    ent,
  };
  return ids.some((id) => map[id]);
}

function matchesLicense(model: Model, ids: string[]) {
  if (!ids.length) return true;
  const openWeights =
    model.priceStart === 0 ||
    ['Meta', 'DeepSeek', 'Mistral', 'NVIDIA', 'Alibaba', 'TII', 'EleutherAI', 'BigScience'].includes(model.lab);
  const commercial = model.priceStart > 0;
  const selfHost = model.priceStart === 0 || /self-host|open source/i.test(model.desc);
  const apiFirst = model.priceStart > 0 && model.types.includes('language');
  const map: Record<string, boolean> = {
    open: openWeights,
    commercial,
    self: selfHost,
    api: apiFirst,
  };
  return ids.some((id) => map[id]);
}

export default function MarketplacePage() {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [activeType, setActiveType] = useState<(typeof typeChips)[number]['value']>('all');
  const [activeLab, setActiveLab] = useState('all');
  const [selectedProviders, setSelectedProviders] = useState<string[]>([]);
  const [selectedPricing, setSelectedPricing] = useState<string[]>([]);
  const [selectedLicenses, setSelectedLicenses] = useState<string[]>([]);
  const [priceMax, setPriceMax] = useState(100);
  const [minRating, setMinRating] = useState(0);
  const [models, setModels] = useState<Model[]>([]);
  const [labs, setLabs] = useState<Lab[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadCatalog() {
      setLoading(true);
      try {
        const [modelsRes, labsRes] = await Promise.all([
          api.getModels(
            {
              search: '',
              lab: 'all',
              types: [],
              priceMax: null,
              minRating: null,
              sort: 'default',
            },
            1,
            1000,
          ),
          api.getLabs(),
        ]);

        if (!mounted) return;

        if (modelsRes.success) setModels(modelsRes.data);
        if (labsRes.success) setLabs(labsRes.data);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadCatalog();

    return () => {
      mounted = false;
    };
  }, []);

  const providerOptions = useMemo(() => {
    return providerIds
      .map((id) => labs.find((lab) => lab.id === id))
      .filter(Boolean) as Lab[];
  }, [labs]);

  const filteredModels = useMemo(() => {
    const q = search.trim().toLowerCase();
    return models.filter((model) => {
      const matchesSearch =
        !q ||
        [model.name, model.org, model.lab, model.desc, ...model.tags].join(' ').toLowerCase().includes(q);
      const matchesType = modelMatchesType(model, activeType);
      const matchesLab = activeLab === 'all' || model.lab === activeLab;
      const matchesProvider = !selectedProviders.length || selectedProviders.includes(model.lab);
      const matchesPrice = model.priceStart <= priceMax;
      const matchesRating = model.rating >= minRating;
      const matchesPriceFilter = matchesPricing(model, selectedPricing);
      const matchesLicenseFilter = matchesLicense(model, selectedLicenses);
      return (
        matchesSearch &&
        matchesType &&
        matchesLab &&
        matchesProvider &&
        matchesPrice &&
        matchesRating &&
        matchesPriceFilter &&
        matchesLicenseFilter
      );
    });
  }, [activeLab, activeType, minRating, priceMax, search, selectedLicenses, selectedPricing, selectedProviders]);

  const visibleLabs = useMemo(() => {
    return labs.map((lab) => ({
      ...lab,
      count: models.filter((model) => model.lab === lab.id).length,
    }));
  }, [labs, models]);

  const visibleCount = filteredModels.length;
  const totalCount = models.length;
  const activePills = [
    activeType !== 'all' ? typeChips.find((c) => c.value === activeType)?.label : null,
    activeLab !== 'all' ? labs.find((lab) => lab.id === activeLab)?.name : null,
    selectedPricing.length ? `${selectedPricing.length} pricing filter${selectedPricing.length > 1 ? 's' : ''}` : null,
    selectedLicenses.length ? `${selectedLicenses.length} license filter${selectedLicenses.length > 1 ? 's' : ''}` : null,
  ].filter(Boolean) as string[];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="min-h-screen bg-[#F4F2EE]"
    >
      <header className="border-b border-[#ECEAE4] bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1600px] px-4 py-4 md:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm text-[#2563A6]">
                <Sparkles className="h-4 w-4" />
                {t('marketplace.badge')}
              </div>
              <h1 className="font-['Syne'] text-2xl font-bold tracking-[-0.03em] text-[#1C1A16] md:text-3xl">
                {t('marketplace.title')}
              </h1>
              <p className="mt-1 text-sm text-[#5A5750]">
                  {loading ? t('marketplace.loadingCatalog') : t('marketplace.subtitle', { count: totalCount })}
              </p>
            </div>

            <div className="flex w-full items-center gap-2 lg:max-w-[640px]">
              <SearchInput
                placeholder={t('marketplace.searchPlaceholder')}
                value={search}
                onChange={setSearch}
                fullWidth
              />
              <button className="rounded-full border border-[#ECEAE4] bg-white p-2.5 text-[#9E9B93] interactive" title={t('marketplace.voiceSearch')}>
                <Mic className="h-4 w-4" />
              </button>
              <button className="rounded-full border border-[#ECEAE4] bg-white p-2.5 text-[#9E9B93] interactive" title={t('marketplace.attachFile')}>
                <Paperclip className="h-4 w-4" />
              </button>
              <button className="rounded-full border border-[#ECEAE4] bg-white p-2.5 text-[#9E9B93] interactive" title={t('marketplace.uploadImage')}>
                <ImageIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 overflow-x-auto pb-1">
            {typeChips.map((chip) => (
              <button
                key={chip.value}
                onClick={() => setActiveType(chip.value)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all interactive ${
                  activeType === chip.value
                    ? 'border-[#2563A6] bg-[#EFF6FF] text-[#2563A6]'
                    : 'border-[#ECEAE4] bg-white text-[#5A5750] hover:border-[#2563A6]/50 hover:bg-[#F9F7F3]'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="border-b border-[#ECEAE4] bg-white">
        <div className="mx-auto max-w-[1600px] px-4 py-3 md:px-6">
          <div className="flex items-center gap-3 overflow-x-auto">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">
              <SlidersHorizontal className="h-4 w-4" />
              {t('marketplace.aiLabs')}
            </div>
            {visibleLabs.map((lab) => (
              <button
                key={lab.id}
                onClick={() => setActiveLab(lab.id === activeLab ? 'all' : lab.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all interactive ${
                  activeLab === lab.id
                    ? 'border-[#2563A6] bg-[#2563A6] text-white'
                    : 'border-[#ECEAE4] bg-[#F9F7F3] text-[#5A5750] hover:border-[#2563A6]/40'
                }`}
              >
                <span className="text-base">{lab.icon}</span>
                {lab.name}
                <span className={`text-xs ${activeLab === lab.id ? 'text-white/80' : 'text-[#9E9B93]'}`}>
                  ({lab.count})
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1600px] px-4 py-5 md:px-6">
        <div className="grid gap-5 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[270px_minmax(0,1fr)]">
          <aside className="hidden rounded-[28px] border border-[#ECEAE4] bg-white p-4 shadow-sm lg:block lg:sticky lg:top-[132px] lg:h-[calc(100vh-150px)] lg:overflow-y-auto">
            <div className="rounded-2xl border border-[#B7CCE3] bg-[#F3F8FC] p-4">
              <p className="text-sm font-semibold text-[#2563A6]">{t('marketplace.needHelp')}</p>
              <p className="mt-1 text-sm leading-6 text-[#5A5750]">
                {t('marketplace.needHelpDesc')}
              </p>
            </div>

            <div className="mt-5 space-y-5">
              <section>
                <div className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">
                  {t('marketplace.provider')}
                </div>
                <div className="space-y-2">
                  {providerOptions.map((provider) => (
                    <label key={provider.id} className="flex cursor-pointer items-center gap-2 text-sm text-[#5A5750]">
                      <input
                        type="checkbox"
                        checked={selectedProviders.includes(provider.id)}
                        onChange={() =>
                          setSelectedProviders((current) =>
                            current.includes(provider.id)
                              ? current.filter((item) => item !== provider.id)
                              : [...current, provider.id],
                          )
                        }
                        className="h-4 w-4 rounded border-[#ECEAE4] text-[#2563A6]"
                      />
                      <span>{provider.name}</span>
                    </label>
                  ))}
                </div>
              </section>

              <section>
                <div className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">
                  {t('marketplace.pricingModel')}
                </div>
                <div className="space-y-2">
                  {pricingFilters.map((filter) => (
                    <label key={filter.id} className="flex cursor-pointer items-center gap-2 text-sm text-[#5A5750]">
                      <input
                        type="checkbox"
                        checked={selectedPricing.includes(filter.id)}
                        onChange={() =>
                          setSelectedPricing((current) =>
                            current.includes(filter.id)
                              ? current.filter((item) => item !== filter.id)
                              : [...current, filter.id],
                          )
                        }
                        className="h-4 w-4 rounded border-[#ECEAE4] text-[#2563A6]"
                      />
                      <span>{filter.label}</span>
                    </label>
                  ))}
                </div>
              </section>

              <section>
                <div className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">
                  {t('marketplace.maxPrice')}
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="w-full accent-[#2563A6]"
                />
                <div className="mt-2 text-sm text-[#5A5750]">{t('marketplace.upTo', { value: priceMax })}</div>
              </section>

              <section>
                <div className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">
                  {t('marketplace.minRating')}
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'Any', value: 0 },
                    { label: '4+ ⭐', value: 4 },
                    { label: '4.5+ ⭐', value: 4.5 },
                  ].map((pill) => (
                    <button
                      key={pill.label}
                      onClick={() => setMinRating(pill.value)}
                      className={`rounded-full border px-3 py-1.5 text-sm transition-all interactive ${
                        minRating === pill.value
                          ? 'border-[#2563A6] bg-[#EFF6FF] text-[#2563A6]'
                          : 'border-[#ECEAE4] bg-white text-[#5A5750] hover:border-[#2563A6]/40'
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <div className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#9E9B93]">
                  {t('marketplace.licence')}
                </div>
                <div className="space-y-2">
                  {licenseFilters.map((filter) => (
                    <label key={filter.id} className="flex cursor-pointer items-center gap-2 text-sm text-[#5A5750]">
                      <input
                        type="checkbox"
                        checked={selectedLicenses.includes(filter.id)}
                        onChange={() =>
                          setSelectedLicenses((current) =>
                            current.includes(filter.id)
                              ? current.filter((item) => item !== filter.id)
                              : [...current, filter.id],
                          )
                        }
                        className="h-4 w-4 rounded border-[#ECEAE4] text-[#2563A6]"
                      />
                      <span>{filter.label}</span>
                    </label>
                  ))}
                </div>
              </section>
            </div>
          </aside>

          <section className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-['Syne'] text-xl font-bold tracking-[-0.03em] text-[#1C1A16]">
                  {t('marketplace.modelsFound', { count: visibleCount.toLocaleString() })}
                </h2>
                <p className="mt-1 text-sm text-[#5A5750]">
                  {t('marketplace.showingJson')}
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-[#9E9B93]">
                <span className="rounded-full border border-[#ECEAE4] bg-white px-3 py-1.5">
                  {t('marketplace.sortRelevance')}
                </span>
                <span className="rounded-full border border-[#ECEAE4] bg-white px-3 py-1.5">
                  {t('marketplace.updatedDaily')}
                </span>
              </div>
            </div>

            {activePills.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {activePills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-[#B7CCE3] bg-[#F3F8FC] px-3 py-1 text-xs font-medium text-[#2563A6]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            )}

            {loading ? (
              <div className="rounded-[28px] border border-[#ECEAE4] bg-white p-12 text-center">
                <p className="text-xl font-medium text-[#5A5750] mb-2">{t('marketplace.loadingModels')}</p>
                <p className="text-sm text-[#9E9B93]">{t('marketplace.fetchingCatalog')}</p>
              </div>
            ) : filteredModels.length === 0 ? (
              <div className="rounded-[28px] border border-dashed border-[#ECEAE4] bg-white p-12 text-center">
                <p className="text-xl font-medium text-[#5A5750] mb-2">{t('marketplace.noModels')}</p>
                <p className="text-sm text-[#9E9B93]">{t('marketplace.adjustFilters')}</p>
              </div>
            ) : (
              <ModelGrid models={filteredModels} columns={4} />
            )}
          </section>
        </div>
      </main>
    </motion.div>
  );
}

