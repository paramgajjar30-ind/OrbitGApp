import React from 'react';
import { CLASSIFICATIONS } from '../data/pdrOverviewData';
import { DataClassification } from '../engineering/types';

const COLOR_MAP: Record<DataClassification, string> = {
  verified: 'text-emerald-700',
  estimate: 'text-blue-700',
  assumption: 'text-amber-700',
  unknown: 'text-rose-700',
};

const COMPACT_LABELS: Record<DataClassification, string> = {
  verified: 'Verified',
  estimate: 'Estimate',
  assumption: 'Assumption',
  unknown: 'Unknown',
};

export function ClassificationTag({
  type,
  compact = false,
}: {
  type: DataClassification;
  compact?: boolean;
}) {
  const meta = CLASSIFICATIONS[type];
  return (
    <span
      title={meta.description}
      className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium whitespace-nowrap ${COLOR_MAP[type]}`}
    >
      <span aria-hidden="true">{meta.symbol}</span>
      <span>{compact ? COMPACT_LABELS[type] : meta.label}</span>
    </span>
  );
}
