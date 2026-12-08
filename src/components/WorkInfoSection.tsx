import React from 'react';
import { ClipboardCheck } from 'lucide-react';
import { DailyProgressReport, ValidationResult } from '../utils/reportLogic';

interface WorkInfoSectionProps {
  report: DailyProgressReport;
  validationErrors: ValidationResult['errors'];
  onChangeField: (
    field: 'relokasi' | 'vendor' | 'tanggal' | 'mp' | 'pic',
    value: string
  ) => void;
}

export const WorkInfoSection: React.FC<WorkInfoSectionProps> = ({
  report,
  validationErrors,
  onChangeField,
}) => {
  return (
    <section
      aria-labelledby="work-info-heading"
      className="neon-sign-card rounded-2xl p-4 sm:p-5 border border-violet-400/45 shadow-[0_0_24px_-8px_rgba(167,139,250,0.35)]"
    >
      <div className="pb-3 border-b border-violet-400/20 flex items-center gap-3">
        <span
          className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500/25 to-fuchsia-500/25 border border-violet-400/60 text-violet-200 flex items-center justify-center shadow-[0_0_14px_-2px_rgba(167,139,250,0.55)] shrink-0"
          aria-hidden="true"
        >
          <ClipboardCheck className="w-5 h-5 text-fuchsia-300" />
        </span>
        <h2
          id="work-info-heading"
          className="font-display text-base font-bold text-white tracking-tight"
        >
          Work Information
        </h2>
      </div>

      <div className="mt-4 space-y-3.5">
        <div>
          <label
            htmlFor="field-relokasi"
            className="block text-xs font-semibold text-slate-200 mb-1.5"
          >
            RELOKASI <span className="text-pink-400">*</span>
          </label>
          <input
            id="field-relokasi"
            type="text"
            value={report.relokasi}
            onChange={(e) => onChangeField('relokasi', e.target.value)}
            aria-invalid={Boolean(validationErrors.relokasi)}
            className={`neon-sign-input w-full min-h-[44px] px-3.5 rounded-xl text-sm ${
              validationErrors.relokasi
                ? '!border-rose-400 focus:!border-rose-300'
                : ''
            }`}
          />
          {validationErrors.relokasi && (
            <p className="mt-1 text-xs font-medium text-rose-300">
              {validationErrors.relokasi}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="field-vendor"
            className="block text-xs font-semibold text-slate-200 mb-1.5"
          >
            VENDOR <span className="text-pink-400">*</span>
          </label>
          <input
            id="field-vendor"
            type="text"
            value={report.vendor}
            onChange={(e) => onChangeField('vendor', e.target.value)}
            aria-invalid={Boolean(validationErrors.vendor)}
            className={`neon-sign-input w-full min-h-[44px] px-3.5 rounded-xl text-sm ${
              validationErrors.vendor
                ? '!border-rose-400 focus:!border-rose-300'
                : ''
            }`}
          />
          {validationErrors.vendor && (
            <p className="mt-1 text-xs font-medium text-rose-300">
              {validationErrors.vendor}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label
              htmlFor="field-tanggal"
              className="block text-xs font-semibold text-slate-200 mb-1.5"
            >
              Tanggal <span className="text-pink-400">*</span>
            </label>
            <input
              id="field-tanggal"
              type="date"
              value={report.tanggal}
              onChange={(e) => onChangeField('tanggal', e.target.value)}
              aria-invalid={Boolean(validationErrors.tanggal)}
              className={`neon-sign-input w-full min-h-[44px] px-3 rounded-xl font-mono text-sm ${
                validationErrors.tanggal
                  ? '!border-rose-400 focus:!border-rose-300'
                  : ''
              }`}
            />
            {validationErrors.tanggal && (
              <p className="mt-1 text-xs font-medium text-rose-300">
                {validationErrors.tanggal}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="field-mp"
              className="block text-xs font-semibold text-slate-200 mb-1.5"
            >
              MP (Manpower)
            </label>
            <input
              id="field-mp"
              type="text"
              value={report.mp}
              onChange={(e) => onChangeField('mp', e.target.value)}
              className="neon-sign-input w-full min-h-[44px] px-3.5 rounded-xl text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="field-pic"
              className="block text-xs font-semibold text-slate-200 mb-1.5"
            >
              PIC Lapangan <span className="text-pink-400">*</span>
            </label>
            <input
              id="field-pic"
              type="text"
              value={report.pic}
              onChange={(e) => onChangeField('pic', e.target.value)}
              aria-invalid={Boolean(validationErrors.pic)}
              className={`neon-sign-input w-full min-h-[44px] px-3.5 rounded-xl text-sm ${
                validationErrors.pic
                  ? '!border-rose-400 focus:!border-rose-300'
                  : ''
              }`}
            />
            {validationErrors.pic && (
              <p className="mt-1 text-xs font-medium text-rose-300">
                {validationErrors.pic}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
