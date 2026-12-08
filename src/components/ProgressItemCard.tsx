import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ChevronDown, ChevronUp, Minus, Plus } from 'lucide-react';
import {
  ProgressCategoryId,
  ProgressItemEntry,
  ProgressItemSpec,
  calculateProgressItem,
  formatNum,
  formatPct,
} from '../utils/reportLogic';

interface ProgressItemCardProps {
  spec: ProgressItemSpec;
  entry: ProgressItemEntry;
  isExpanded: boolean;
  onToggle: () => void;
  onChange: (itemId: string, nextEntry: ProgressItemEntry) => void;
}

const ITEM_NEON_ACCENTS: Record<
  ProgressCategoryId,
  {
    expandedBg: string;
    expandedDivider: string;
    bar: string;
    activePct: string;
    activeChevron: string;
    dailyLabel: string;
    dailyInput: string;
    plusBtn: string;
  }
> = {
  boring_rojok: {
    expandedBg: 'bg-cyan-500/[0.08]',
    expandedDivider: 'border-cyan-400/25',
    bar: 'from-cyan-400 to-blue-400 shadow-[0_0_8px_rgba(34,211,238,0.7)]',
    activePct: 'text-cyan-300',
    activeChevron: 'bg-cyan-500 border-cyan-300 text-slate-950 shadow-[0_0_12px_rgba(34,211,238,0.7)]',
    dailyLabel: 'text-cyan-300',
    dailyInput: 'border-cyan-400/75 bg-cyan-950/35 focus:border-cyan-300',
    plusBtn: 'border-cyan-400/60 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200',
  },
  instalasi_handhole: {
    expandedBg: 'bg-amber-500/[0.08]',
    expandedDivider: 'border-amber-400/25',
    bar: 'from-amber-400 to-orange-400 shadow-[0_0_8px_rgba(251,191,36,0.7)]',
    activePct: 'text-amber-300',
    activeChevron: 'bg-amber-400 border-amber-200 text-slate-950 shadow-[0_0_12px_rgba(251,191,36,0.7)]',
    dailyLabel: 'text-amber-300',
    dailyInput: 'border-amber-400/75 bg-amber-950/30 focus:border-amber-300',
    plusBtn: 'border-amber-400/60 bg-amber-500/20 hover:bg-amber-500/30 text-amber-200',
  },
  penarikan_kabel: {
    expandedBg: 'bg-pink-500/[0.08]',
    expandedDivider: 'border-pink-400/25',
    bar: 'from-pink-400 to-purple-400 shadow-[0_0_8px_rgba(244,114,182,0.7)]',
    activePct: 'text-pink-300',
    activeChevron: 'bg-pink-500 border-pink-300 text-white shadow-[0_0_12px_rgba(244,114,182,0.7)]',
    dailyLabel: 'text-pink-300',
    dailyInput: 'border-pink-400/75 bg-pink-950/30 focus:border-pink-300',
    plusBtn: 'border-pink-400/60 bg-pink-500/20 hover:bg-pink-500/30 text-pink-200',
  },
};

export const ProgressItemCard: React.FC<ProgressItemCardProps> = ({
  spec,
  entry,
  isExpanded,
  onToggle,
  onChange,
}) => {
  const computed = calculateProgressItem(spec, entry);
  const stepAmount = spec.unit === 'm' ? 5 : 1;
  const barWidth = Math.min(100, Math.max(0, computed.percentage));
  const isComplete = computed.percentage >= 100 && computed.sow > 0;
  const accent = ITEM_NEON_ACCENTS[spec.category];

  const updateField = (field: keyof ProgressItemEntry, rawValue: string) => {
    const parsed = rawValue === '' ? 0 : parseFloat(rawValue);
    const safeVal = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
    onChange(spec.id, {
      ...entry,
      [field]: safeVal,
    });
  };

  const adjustDaily = (delta: number) => {
    const nextDaily = Math.max(0, Math.round((entry.daily + delta) * 100) / 100);
    onChange(spec.id, {
      ...entry,
      daily: nextDaily,
    });
  };

  return (
    <div
      className={`border-b border-white/10 last:border-b-0 transition-colors duration-150 ${
        isExpanded ? `${accent.expandedBg} -mx-4 sm:-mx-5 px-4 sm:px-5` : ''
      }`}
    >
      {/* Interactive Item Header Button (Collapsed/Expanded Trigger) */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={`${spec.id}-panel`}
        className="w-full min-h-[58px] py-3.5 flex items-center justify-between gap-3 text-left active:scale-[0.99] transition-transform"
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-white leading-snug truncate">
              {spec.label}
            </span>
            <span
              className={`font-mono text-sm font-bold tabular-nums shrink-0 ${
                isComplete
                  ? 'text-emerald-300'
                  : computed.daily > 0
                    ? accent.activePct
                    : 'text-slate-100'
              }`}
            >
              {formatPct(computed.percentage)}%
            </span>
          </div>

          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs text-slate-300">
            <span className="font-mono tabular-nums text-slate-300 font-medium">
              {formatNum(computed.sow)}
              {spec.reportUnitSuffix}/{formatNum(computed.daily)}
              {spec.reportUnitSuffix}/{formatNum(computed.total)}
              {spec.reportUnitSuffix}/{formatPct(computed.percentage)}%
            </span>
            {computed.sow > 0 && (
              <span className="font-mono text-[11px] tabular-nums shrink-0">
                {isComplete ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Target tercapai</span>
                  </span>
                ) : (
                  <span className="text-slate-300">
                    Sisa {formatNum(computed.remaining)} {spec.unit}
                  </span>
                )}
              </span>
            )}
          </div>

          {/* Neon progress bar */}
          <div className="mt-2 h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full bg-gradient-to-r transition-all duration-200 ${
                isComplete
                  ? 'from-emerald-400 to-lime-300 shadow-[0_0_8px_rgba(52,211,153,0.75)]'
                  : accent.bar
              }`}
              style={{ width: `${barWidth}%` }}
            />
          </div>
        </div>

        <span
          className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl border transition-all shrink-0 ${
            isExpanded
              ? accent.activeChevron
              : 'bg-white/[0.06] border-white/15 text-slate-300'
          }`}
          aria-hidden="true"
        >
          {isExpanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </span>
      </button>

      {/* Expanded Inner Features Only When Clicked */}
      {isExpanded && (
        <motion.div
          id={`${spec.id}-panel`}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className={`pb-4 pt-1 border-t ${accent.expandedDivider}`}
        >
          <div className="mt-2.5 grid grid-cols-12 gap-2.5 items-end">
            <div className="col-span-6 sm:col-span-3">
              <label
                htmlFor={`${spec.id}-sow`}
                className="block text-[11px] font-semibold text-slate-200 mb-1"
              >
                SOW ({spec.unit})
              </label>
              <input
                id={`${spec.id}-sow`}
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={entry.sow === 0 ? '' : entry.sow}
                onChange={(e) => updateField('sow', e.target.value)}
                className="neon-sign-input w-full min-h-[44px] px-3 rounded-xl font-mono text-sm tabular-nums"
              />
            </div>

            <div className="col-span-6 sm:col-span-3">
              <label
                htmlFor={`${spec.id}-prev`}
                className="block text-[11px] font-semibold text-slate-200 mb-1"
              >
                Prev ({spec.unit})
              </label>
              <input
                id={`${spec.id}-prev`}
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={entry.prevTotal === 0 ? '' : entry.prevTotal}
                onChange={(e) => updateField('prevTotal', e.target.value)}
                className="neon-sign-input w-full min-h-[44px] px-3 rounded-xl font-mono text-sm tabular-nums"
              />
            </div>

            <div className="col-span-12 sm:col-span-6">
              <label
                htmlFor={`${spec.id}-daily`}
                className={`block text-[11px] font-semibold mb-1 ${accent.dailyLabel}`}
              >
                Progress Daily ({spec.unit})
              </label>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => adjustDaily(-stepAmount)}
                  aria-label={`Kurangi ${spec.label} sebesar ${stepAmount} ${spec.unit}`}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-white/20 bg-[#0B0A16] hover:bg-white/10 active:scale-95 text-slate-200 transition-all shrink-0"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <input
                  id={`${spec.id}-daily`}
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  value={entry.daily === 0 ? '' : entry.daily}
                  onChange={(e) => updateField('daily', e.target.value)}
                  className={`w-full min-w-0 min-h-[44px] px-2.5 text-center rounded-xl border focus:outline-none font-mono text-sm font-bold tabular-nums text-white transition-all ${accent.dailyInput}`}
                />
                <button
                  type="button"
                  onClick={() => adjustDaily(stepAmount)}
                  aria-label={`Tambah ${spec.label} sebesar ${stepAmount} ${spec.unit}`}
                  className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border active:scale-95 transition-all shrink-0 ${accent.plusBtn}`}
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
