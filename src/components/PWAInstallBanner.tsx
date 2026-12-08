import React, { useEffect, useState } from 'react';
import { Check, Download, MoreVertical, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

const DISMISS_STORAGE_KEY = 'dp_pwa_banner_dismissed_v1';

export const PWAInstallBanner: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install, markInstalled } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(DISMISS_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (isInstalled && showGuideModal) {
      setShowGuideModal(false);
    }
  }, [isInstalled, showGuideModal]);

  useEffect(() => {
    if (!showGuideModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuideModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showGuideModal]);

  if (isInstalled || dismissed) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuideModal(true);
  };

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISS_STORAGE_KEY, '1');
    } catch {
      // Ignore storage write failures
    }
  };

  const handleConfirmInstalled = () => {
    markInstalled();
    setShowGuideModal(false);
  };

  return (
    <>
      <section
        aria-label="Pasang ikon aplikasi di layar utama HP"
        className="rounded-2xl bg-gradient-to-r from-[#1A1332] via-[#131026] to-[#0E182A] border border-cyan-400/45 shadow-[0_0_24px_-8px_rgba(34,211,238,0.45)] p-3 sm:p-3.5 flex items-center justify-between gap-2.5"
      >
        <div className="flex items-center gap-3 min-w-0">
          <img
            src="/pwa-192x192.png"
            alt="Ikon Aplikasi Daily Progress FO"
            className="w-10 h-10 rounded-xl border border-fuchsia-400/50 shadow-[0_0_14px_-3px_rgba(232,121,249,0.55)] shrink-0"
          />
          <div className="min-w-0">
            <p className="font-display text-xs sm:text-sm font-bold text-white leading-tight">
              Pasang Ikon di HP
            </p>
            <p className="text-[11px] sm:text-xs text-slate-300 leading-snug mt-0.5">
              Buka instan tanpa link
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleInstallClick}
            className="min-h-[44px] px-3 sm:px-3.5 py-2 rounded-xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-600 hover:from-fuchsia-500 hover:to-cyan-500 active:scale-[0.98] text-white text-xs font-semibold inline-flex items-center gap-1.5 border border-fuchsia-300/40 shadow-[0_0_16px_-4px_rgba(232,121,249,0.6)] transition-all whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isInstallable ? 'Pasang App' : 'Cara Pasang'}</span>
          </button>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Tutup banner pasang ikon aplikasi"
            className="min-w-[44px] min-h-[44px] rounded-xl text-slate-400 hover:text-white hover:bg-white/5 inline-flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {showGuideModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-[#121024] border border-fuchsia-400/50 shadow-[0_0_36px_-6px_rgba(232,121,249,0.55)] p-5 space-y-4 text-slate-100">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/pwa-192x192.png"
                  alt="Ikon Daily Progress FO"
                  className="w-11 h-11 rounded-xl border border-cyan-400/50 shrink-0"
                />
                <div>
                  <h3 id="pwa-guide-title" className="font-display text-base font-bold text-white leading-snug">
                    Pasang Ikon di Layar HP
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Buka langsung seperti aplikasi HP
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="Tutup panduan pasang ikon"
                className="min-w-[44px] min-h-[44px] -mt-1 -mr-1 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 inline-flex items-center justify-center"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              {!isIOS && (
                <div className="rounded-xl bg-[#0B0A16] border border-cyan-400/35 p-3.5 space-y-1.5">
                  <div className="flex items-center gap-2 font-semibold text-cyan-300">
                    <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Android (Google Chrome / Edge)</span>
                  </div>
                  <p className="text-slate-200 leading-relaxed">
                    1. Ketuk tombol menu titik tiga{' '}
                    <MoreVertical className="inline w-3.5 h-3.5 text-cyan-300" aria-hidden="true" />{' '}
                    di pojok kanan atas browser.
                    <br />
                    2. Pilih <strong>Tambahkan ke layar utama</strong> atau{' '}
                    <strong>Instal aplikasi</strong>, lalu ketuk <strong>Instal</strong>.
                  </p>
                </div>
              )}

              <div className="rounded-xl bg-[#0B0A16] border border-pink-400/35 p-3.5 space-y-1.5">
                <div className="flex items-center gap-2 font-semibold text-pink-300">
                  <Share className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>iPhone / iPad (Safari)</span>
                </div>
                <p className="text-slate-200 leading-relaxed">
                  1. Buka aplikasi ini di browser <strong>Safari</strong>.
                  <br />
                  2. Ketuk ikon <strong>Bagikan (Share)</strong> di bilah bawah Safari.
                  <br />
                  3. Gulir ke bawah lalu pilih <strong>Tambah ke Layar Utama</strong> (Add to Home Screen).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleConfirmInstalled}
                className="w-full min-h-[44px] px-3 rounded-xl bg-gradient-to-r from-fuchsia-600 to-cyan-600 hover:from-fuchsia-500 hover:to-cyan-500 text-white font-semibold text-xs sm:text-sm border border-fuchsia-300/35 inline-flex items-center justify-center gap-1.5 transition-all"
              >
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Sudah Terpasang</span>
              </button>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="w-full min-h-[44px] px-3 rounded-xl bg-[#0B0A16] hover:bg-white/5 text-slate-200 font-semibold text-xs sm:text-sm border border-violet-400/35 transition-all"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-5 left-4 z-40 flex items-center gap-2 rounded-xl bg-amber-950/95 border border-amber-400/60 px-3.5 py-2 text-xs font-semibold text-amber-100 shadow-[0_0_20px_-4px_rgba(251,191,36,0.45)]"
    >
      <WifiOff className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
      <span>Mode Offline — Data tersimpan di perangkat</span>
    </div>
  );
};
