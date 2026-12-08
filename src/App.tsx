import React, { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { CheckCircle2, FileText, Filter, Save } from 'lucide-react';
import {
  CategorySummary,
  DailyProgressReport,
  ProgressCategoryId,
  ProgressItemEntry,
  ValidationResult,
  createEmptyReport,
  createNextDayReport,
  validateReportHeader,
} from './utils/reportLogic';
import {
  loadActiveDraft,
  loadSavedReports,
  saveActiveDraft,
  saveReportsList,
  upsertSavedReport,
} from './utils/storage';
import { AppTab, MobileBottomNav, TopBar } from './components/TopBar';
import { AchievementSummaryBar } from './components/AchievementSummaryBar';
import { WorkInfoSection } from './components/WorkInfoSection';
import { CategoryProgressSection } from './components/CategoryProgressSection';
import { NotesAndDocsSection } from './components/NotesAndDocsSection';
import { ReportPreviewPanel } from './components/ReportPreviewPanel';
import { HistoryView } from './components/HistoryView';
import { OfflineIndicator, PWAInstallBanner } from './components/PWAInstallBanner';

interface ToastState {
  message: string;
  tone: 'success' | 'error';
}

type CategoryFilter = 'all' | ProgressCategoryId;

export default function App() {
  const [savedReports, setSavedReports] = useState<DailyProgressReport[]>(() =>
    loadSavedReports()
  );
  const [report, setReport] = useState<DailyProgressReport>(() => {
    const draft = loadActiveDraft();
    if (draft) return draft;
    return createEmptyReport();
  });
  const [activeTab, setActiveTab] = useState<AppTab>('input');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [showOnlyActiveSow, setShowOnlyActiveSow] = useState(false);
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationResult['errors']>({});
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    saveActiveDraft(report);
  }, [report]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message: string, tone: 'success' | 'error' = 'success') => {
    setToast({ message, tone });
  };

  const handleFieldChange = (
    field: 'relokasi' | 'vendor' | 'tanggal' | 'mp' | 'pic',
    value: string
  ) => {
    setReport((prev) => ({ ...prev, [field]: value }));
    if (validationErrors[field as keyof ValidationResult['errors']]) {
      setValidationErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleItemChange = (itemId: string, nextEntry: ProgressItemEntry) => {
    setReport((prev) => ({
      ...prev,
      items: {
        ...prev.items,
        [itemId]: nextEntry,
      },
    }));
  };

  const handleTextChange = (field: 'kendala' | 'catatan', value: string) => {
    setReport((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveReport = () => {
    const check = validateReportHeader(report);
    if (!check.valid) {
      setValidationErrors(check.errors);
      setActiveTab('input');
      showToast('Lengkapi Relokasi, Vendor, Tanggal, dan PIC terlebih dahulu.', 'error');
      window.scrollTo(0, 0);
      return;
    }

    const updatedList = upsertSavedReport(savedReports, report);
    const result = saveReportsList(updatedList);
    if (!result.ok) {
      showToast(result.error || 'Gagal menyimpan laporan.', 'error');
      return;
    }
    setSavedReports(updatedList);
    setValidationErrors({});
    showToast('Laporan Daily Progress berhasil disimpan ke Riwayat.');
  };

  const handleToggleItem = (itemId: string) => {
    setExpandedItemId((prev) => (prev === itemId ? null : itemId));
  };

  const handleNewReport = () => {
    setReport(createEmptyReport());
    setExpandedItemId(null);
    setValidationErrors({});
    setActiveTab('input');
    showToast('Formulir laporan baru siap diisi.');
  };

  const handleOpenSavedReport = (selected: DailyProgressReport) => {
    setReport(selected);
    setExpandedItemId(null);
    setValidationErrors({});
    setActiveTab('input');
    window.scrollTo(0, 0);
  };

  const handleContinueNextDay = (previous: DailyProgressReport) => {
    const nextReport = createNextDayReport(previous);
    setReport(nextReport);
    setExpandedItemId(null);
    setValidationErrors({});
    setActiveTab('input');
    showToast(
      `Melanjutkan proyek "${previous.relokasi}". Total sebelumnya otomatis masuk ke Prev.`
    );
    window.scrollTo(0, 0);
  };

  const handleDeleteSavedReport = (reportId: string) => {
    const next = savedReports.filter((r) => r.id !== reportId);
    saveReportsList(next);
    setSavedReports(next);
    showToast('Laporan dihapus dari riwayat.');
  };

  const handleJumpToCategory = (categoryId: CategorySummary['category']) => {
    setActiveTab('input');
    setCategoryFilter('all');
    setTimeout(() => {
      const el = document.getElementById(`section-${categoryId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const FILTER_SEGMENTS = [
    {
      id: 'all',
      label: 'Semua',
      activeStyle:
        'bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-600 text-white shadow-[0_0_16px_-3px_rgba(232,121,249,0.6)]',
    },
    {
      id: 'boring_rojok',
      label: 'Rojok',
      activeStyle:
        'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_16px_-3px_rgba(34,211,238,0.6)]',
    },
    {
      id: 'instalasi_handhole',
      label: 'Handhole',
      activeStyle:
        'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-[0_0_16px_-3px_rgba(251,191,36,0.6)]',
    },
    {
      id: 'penarikan_kabel',
      label: 'Kabel',
      activeStyle:
        'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-[0_0_16px_-3px_rgba(244,114,182,0.6)]',
    },
  ] as const;

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen flex flex-col neon-sign-canvas text-slate-100">
        <TopBar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          savedCount={savedReports.length}
          onSaveReport={handleSaveReport}
          onNewReport={handleNewReport}
        />

        {/* Toast Notification */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-20 lg:top-20 lg:bottom-auto left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md pointer-events-none"
          >
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className={`px-4 py-3 rounded-2xl shadow-xl border backdrop-blur-xl text-xs sm:text-sm font-semibold flex items-center gap-2.5 pointer-events-auto ${
                toast.tone === 'error'
                  ? 'bg-rose-950/95 border-rose-400 text-rose-100 shadow-[0_0_20px_-4px_rgba(251,113,133,0.5)]'
                  : 'bg-[#121024]/95 border-fuchsia-400/60 text-white shadow-[0_0_22px_-4px_rgba(232,121,249,0.5)]'
              }`}
            >
              <CheckCircle2
                className={`w-4 h-4 shrink-0 ${
                  toast.tone === 'error' ? 'text-rose-400' : 'text-cyan-300'
                }`}
                aria-hidden="true"
              />
              <span>{toast.message}</span>
            </motion.div>
          </div>
        )}

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-6 pt-4 pb-24 lg:pb-10">
          {activeTab === 'history' ? (
            <HistoryView
              reports={savedReports}
              activeReportId={report.id}
              onOpenReport={handleOpenSavedReport}
              onContinueNextDay={handleContinueNextDay}
              onDeleteReport={handleDeleteSavedReport}
              onCreateNew={handleNewReport}
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left/Main Column: Input Editor */}
              <div
                className={`lg:col-span-7 space-y-4 ${
                  activeTab === 'input' ? 'block' : 'hidden lg:block'
                }`}
              >
                <PWAInstallBanner />

                <AchievementSummaryBar
                  report={report}
                  onJumpToCategory={handleJumpToCategory}
                />

                <WorkInfoSection
                  report={report}
                  validationErrors={validationErrors}
                  onChangeField={handleFieldChange}
                />

                {/* Segmented Category Quick Filter & SOW Active Filter */}
                <div className="space-y-2.5 pt-1">
                  <div className="flex items-center justify-between gap-3 px-0.5">
                    <div>
                      <h2 className="font-display text-sm font-bold text-white">
                        Progress Pekerjaan
                      </h2>
                      <p className="text-xs text-slate-300">
                        Ketuk item untuk mengisi SOW & Progress Daily
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowOnlyActiveSow((prev) => !prev)}
                      aria-pressed={showOnlyActiveSow}
                      className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
                        showOnlyActiveSow
                          ? 'bg-amber-500/20 border-amber-400/70 text-amber-200 shadow-[0_0_14px_-4px_rgba(251,191,36,0.5)]'
                          : 'bg-[#121024] border-violet-400/40 text-slate-200 hover:border-pink-400/60'
                      }`}
                    >
                      <Filter className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                      <span>{showOnlyActiveSow ? 'SOW Aktif Saja' : 'Semua Item (13)'}</span>
                    </button>
                  </div>

                  {/* Colorful Interactive Category Segmented Switcher */}
                  <div
                    role="group"
                    aria-label="Filter kategori pekerjaan"
                    className="grid grid-cols-4 gap-1 p-1 bg-[#110F20]/95 border border-fuchsia-400/30 rounded-2xl shadow-[0_0_18px_-8px_rgba(232,121,249,0.4)]"
                  >
                    {FILTER_SEGMENTS.map((seg) => (
                      <button
                        key={seg.id}
                        type="button"
                        onClick={() => setCategoryFilter(seg.id)}
                        className={`min-h-[40px] px-2 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
                          categoryFilter === seg.id
                            ? seg.activeStyle
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {seg.label}
                      </button>
                    ))}
                  </div>
                </div>

                {(categoryFilter === 'all' || categoryFilter === 'boring_rojok') && (
                  <CategoryProgressSection
                    categoryId="boring_rojok"
                    report={report}
                    expandedItemId={expandedItemId}
                    onToggleItem={handleToggleItem}
                    onChangeItem={handleItemChange}
                    showOnlyActiveSow={showOnlyActiveSow}
                  />
                )}

                {(categoryFilter === 'all' || categoryFilter === 'instalasi_handhole') && (
                  <CategoryProgressSection
                    categoryId="instalasi_handhole"
                    report={report}
                    expandedItemId={expandedItemId}
                    onToggleItem={handleToggleItem}
                    onChangeItem={handleItemChange}
                    showOnlyActiveSow={showOnlyActiveSow}
                  />
                )}

                {(categoryFilter === 'all' || categoryFilter === 'penarikan_kabel') && (
                  <CategoryProgressSection
                    categoryId="penarikan_kabel"
                    report={report}
                    expandedItemId={expandedItemId}
                    onToggleItem={handleToggleItem}
                    onChangeItem={handleItemChange}
                    showOnlyActiveSow={showOnlyActiveSow}
                  />
                )}

                <NotesAndDocsSection
                  report={report}
                  onChangeText={handleTextChange}
                />

                {/* Mobile Inline Action Bar at bottom of form */}
                <div className="lg:hidden grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleSaveReport}
                    className="min-h-[48px] px-4 py-3 rounded-xl border border-cyan-400/55 bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-100 font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-[0_0_16px_-5px_rgba(34,211,238,0.45)] transition-colors"
                  >
                    <Save className="w-4 h-4 text-cyan-300" aria-hidden="true" />
                    <span>Simpan</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('preview');
                      window.scrollTo(0, 0);
                    }}
                    className="min-h-[48px] px-4 py-3 rounded-xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-600 hover:from-fuchsia-500 hover:to-cyan-500 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 border border-fuchsia-300/40 shadow-[0_0_22px_-4px_rgba(232,121,249,0.55)] transition-all"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>Lihat Preview</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Live WhatsApp Preview */}
              <div
                className={`lg:col-span-5 lg:sticky lg:top-20 ${
                  activeTab === 'preview' ? 'block' : 'hidden lg:block'
                }`}
              >
                <ReportPreviewPanel
                  report={report}
                  onSaveReport={handleSaveReport}
                  onNotify={(msg) => showToast(msg, 'success')}
                />
              </div>
            </div>
          )}
        </main>

        <OfflineIndicator />

        <MobileBottomNav
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            window.scrollTo(0, 0);
          }}
          savedCount={savedReports.length}
        />
      </div>
    </MotionConfig>
  );
}
