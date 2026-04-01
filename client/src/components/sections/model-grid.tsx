'use client';

import { Model } from '@/lib/types';
import { ModelCard } from '../model/model-card';

export interface ModelGridProps {
  models: Model[];
  columns?: number;
}

export function ModelGrid({ models, columns = 3 }: ModelGridProps) {
  const columnStyles: Record<number, string> = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  };

  if (models.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-xl font-medium text-[#5A5750] mb-2">No models found</p>
        <p className="text-sm text-[#9E9B93]">Try adjusting your filters to see more results.</p>
      </div>
    );
  }

  return (
    <div className={`grid gap-4 ${columnStyles[columns] || columnStyles[2]}`}>
      {models.map((model) => (
        <ModelCard key={model.id} model={model} />
      ))}
    </div>
  );
}
