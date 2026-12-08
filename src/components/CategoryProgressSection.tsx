import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  DailyProgressReport,
  PROGRESS_CATEGORIES,
  PROGRESS_ITEM_SPECS,
  ProgressCategoryId,
  ProgressItemEntry,
  computeCategorySummaries,
  formatNum,
  formatPct,
} from '../utils/reportLogic';
import { ProgressItemCard } from './ProgressItemCard';

interface CategoryProgressSectionProps {
  categoryId: ProgressCategoryId;
  report: DailyProgressReport;
  expandedItemId: string | null;
  onToggleItem: (itemId: string) => void;
  onChangeItem: (itemId: string, nextEntry: ProgressItemEntry) => void;
  defaultOpen?: boolean;
  showOnlyActiveSow: boolean;
}

const CATEGORY_NEON_THEMES: Record<
  ProgressCategoryId,
  {
    cardBorder: string;
    divider: string;
    iconBox: string;
    pctText: string;
    chevronBox: string;
  }
> = {
  boring_rojok: {
    cardBorder: 'border-cyan-400/50 shadow-[0_0_24px_-8px_rgba(34,211,238,0.38)]',
    divider: 'border-cyan-400/20',
    iconBox:
      'bg-gradient-to-br from-cyan-500/25 to-blue-600/25 border border-cyan-400/70 shadow-[0_0_16px_-2px_rgba(34,211,238,0.6)]',
    pctText: 'text-cyan-300',
    chevronBox: 'bg-cyan-500/15 border-cyan-400/40 text-cyan-200',
  },
  instalasi_handhole: {
    cardBorder: 'border-amber-400/50 shadow-[0_0_24px_-8px_rgba(251,191,36,0.38)]',
    divider: 'border-amber-400/20',
    iconBox:
      'bg-gradient-to-br from-amber-500/25 to-orange-600/25 border border-amber-400/70 shadow-[0_0_16px_-2px_rgba(251,191,36,0.6)]',
    pctText: 'text-amber-300',
    chevronBox: 'bg-amber-500/15 border-amber-400/40 text-amber-200',
  },
  penarikan_kabel: {
    cardBorder: 'border-pink-400/50 shadow-[0_0_24px_-8px_rgba(244,114,182,0.38)]',
    divider: 'border-pink-400/20',
    iconBox:
      'bg-gradient-to-br from-pink-500/25 to-purple-600/25 border border-pink-400/70 shadow-[0_0_16px_-2px_rgba(244,114,182,0.6)]',
    pctText: 'text-pink-300',
    chevronBox: 'bg-pink-500/15 border-pink-400/40 text-pink-200',
  },
};

const CategoryNeonIcon: React.FC<{ categoryId: ProgressCategoryId }> = ({ categoryId }) => {
  if (categoryId === 'boring_rojok') {
    // Attractive multi-color neon boring/conduit pipe icon
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 15h11l5-3-5-3H3v6z"
          stroke="#22D3EE"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M7 9v6M11 9v6" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M19 12h3" stroke="#FDE047" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M3 19h18" stroke="#A78BFA" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="2 3" />
      </svg>
    );
  }
  if (categoryId === 'instalasi_handhole') {
    // Attractive multi-color neon underground handhole vault icon
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="4"
          y="6"
          width="16"
          height="13"
          rx="2.5"
          stroke="#FBBF24"
          strokeWidth="2"
        />
        <path d="M4 10h16" stroke="#FB923C" strokeWidth="1.8" />
        <rect x="9" y="13" width="6" height="3" rx="1" fill="#FDE047" />
        <path d="M8 6V4M16 6V4" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  // Attractive multi-color neon fiber optic cable reel & signal icon
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="12" r="5.5" stroke="#F472B6" strokeWidth="2" />
      <circle cx="9" cy="12" r="2" fill="#22D3EE" />
      <path
        d="M14.5 12H18c1.5 0 2.5-1.2 2.5-2.8 0-1.5-1-2.7-2.5-2.7"
        stroke="#C084FC"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M15 17h6" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

export const CategoryProgressSection: React.FC<CategoryProgressSectionProps> = ({
  categoryId,
  report,
  expandedItemId,
  onToggleItem,
  onChangeItem,
  defaultOpen = true,
  showOnlyActiveSow,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const category = PROGRESS_CATEGORIES.find((c) => c.id === categoryId)!;
  const specs = PROGRESS_ITEM_SPECS.filter((s) => s.category === categoryId);
  const summary = computeCategorySummaries(report).find((s) => s.category === categoryId)!;
  const theme = CATEGORY_NEON_THEMES[categoryId];

  const visibleSpecs = showOnlyActiveSow
    ? specs.filter((s) => {
        const entry = report.items[s.id];
        return entry && (entry.sow > 0 || entry.prevTotal > 0 || entry.daily > 0);
      })
    : specs;

  return (
    <section
      id={`section-${categoryId}`}
      aria-labelledby={`heading-${categoryId}`}
      className={`neon-sign-card rounded-2xl overflow-hidden border ${theme.cardBorder}`}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full min-h-[60px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-white/[0.03] active:scale-[0.995] transition-all"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            className={`w-10 h-10 rounded-xl ${theme.iconBox} flex items-center justify-center shrink-0`}
            aria-hidden="true"
          >
            <CategoryNeonIcon categoryId={categoryId} />
          </span>
          <div className="min-w-0">
            <h2
              id={`heading-${categoryId}`}
              className="font-display text-sm sm:text-base font-bold text-white truncate"
            >
              {category.title}
            </h2>
            <p className="text-xs text-slate-300 mt-0.5 flex flex-wrap items-center gap-1.5">
              <span className="font-mono font-semibold text-slate-100 tabular-nums">
                {formatNum(summary.totalCumulative)}/{formatNum(summary.totalSow)} {category.unitLabel}
              </span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span className={`font-mono font-bold tabular-nums ${theme.pctText}`}>
                {formatPct(summary.percentage)}%
              </span>
            </p>
          </div>
        </div>

        <span
          className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl border shrink-0 ${theme.chevronBox}`}
        >
          {isOpen ? (
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          )}
        </span>
      </button>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className={`px-4 sm:px-5 pb-1 border-t ${theme.divider}`}
        >
          {visibleSpecs.length > 0 ? (
            visibleSpecs.map((spec) => (
              <ProgressItemCard
                key={spec.id}
                spec={spec}
                entry={report.items[spec.id] || { sow: 0, prevTotal: 0, daily: 0 }}
                isExpanded={expandedItemId === spec.id}
                onToggle={() => onToggleItem(spec.id)}
                onChange={onChangeItem}
              />
            ))
          ) : (
            <div className="py-5 text-center text-xs text-slate-300">
              Belum ada item dengan nilai SOW di kategori ini. Nonaktifkan filter "SOW Aktif" untuk mengisi volume.
            </div>
          )}
        </motion.div>
      )}
    </section>
  );
};
