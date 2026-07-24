import React, { useState } from 'react';
import { Coffee, X, QrCode, Download, ExternalLink, ShieldCheck } from 'lucide-react';

export const TrakteerWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedNominal, setSelectedNominal] = useState<number>(12000);
  const [showDocModal, setShowDocModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const nominals = [6000, 12000, 24000, 50000, 100000];

  const handleDownloadCode = () => {
    const sourceSummary = `
# WaliSantri Portal - Open Source Source Code
Open Source oleh MZF - 2026

Tech Stack:
- React 18 + Vite + TypeScript
- Tailwind CSS
- TanStack Query / React Router / Lucide Icons
- jsPDF untuk Rapor Digital PDF

Repository: https://github.com/mzf/walisantri-portal
Trakteer: https://trakteer.id/perpus_opera/

Terima kasih telah menggunakan dan mendownload source code ini!
    `.trim();

    const blob = new Blob([sourceSummary], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'walisantri_portal_source_code_mzf_2026.md');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <>
      {/* Floating Widget Button */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
        <div className="bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-xl border border-emerald-200 text-xs text-slate-800 max-w-xs flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-amber-500 text-emerald-950 flex items-center justify-center font-bold shrink-0 shadow">
            ☕
          </div>
          <div>
            <p className="font-semibold leading-snug">Web app ini gratis & bebas iklan. Traktir kopi untuk bantu biaya server?</p>
            <div className="flex items-center gap-3 mt-1.5">
              <button
                onClick={() => setIsOpen(true)}
                className="text-emerald-800 font-bold hover:underline"
              >
                Traktir Kopi
              </button>
              <button
                onClick={() => setShowDocModal(true)}
                className="text-slate-600 hover:underline"
              >
                Dokumentasi & Source Code
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-extrabold px-4 py-3 rounded-full shadow-2xl transition flex items-center gap-2 text-sm hover:scale-105 border-2 border-white"
        >
          <Coffee className="w-4 h-4" />
          <span>Traktir Kopi (Trakteer)</span>
        </button>
      </div>

      {/* Trakteer Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-2xl mx-auto flex items-center justify-center text-2xl font-bold mb-3 shadow-inner">
                ☕
              </div>
              <h3 className="text-lg font-extrabold text-slate-800">Traktir Kopi untuk Server</h3>
              <p className="text-xs text-slate-500 mt-1">
                Dukung pengembangan WaliSantri Portal di <a href="https://trakteer.id/perpus_opera/" target="_blank" rel="noreferrer" className="text-emerald-700 font-bold underline inline-flex items-center gap-0.5">trakteer.id/perpus_opera <ExternalLink className="w-3 h-3" /></a>
              </p>
            </div>

            {/* Nominal Options */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Pilih Nominal Traktiran (Kelipatan Rp6.000):
              </label>
              <div className="grid grid-cols-3 gap-2">
                {nominals.map(nom => (
                  <button
                    key={nom}
                    onClick={() => setSelectedNominal(nom)}
                    className={`py-2.5 rounded-xl text-xs font-bold transition border ${
                      selectedNominal === nom
                        ? 'bg-amber-500 text-emerald-950 border-amber-600 shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Rp {nom.toLocaleString('id-ID')}
                  </button>
                ))}
              </div>
            </div>

            {/* QR Code Mockup */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-center mb-6">
              <div className="w-36 h-36 bg-white border-2 border-slate-200 rounded-xl mx-auto flex items-center justify-center p-2 shadow-sm mb-3">
                <QrCode className="w-32 h-32 text-slate-800" />
              </div>
              <p className="text-xs font-bold text-slate-800">Scan QRIS (GoPay, OVO, Dana, BCA, QRIS)</p>
              <p className="text-sm font-extrabold text-emerald-800 mt-1">Nominal: Rp {selectedNominal.toLocaleString('id-ID')}</p>
            </div>

            <a
              href="https://trakteer.id/perpus_opera/"
              target="_blank"
              rel="noreferrer"
              className="w-full bg-emerald-900 hover:bg-emerald-950 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 text-xs shadow-lg"
            >
              <span>Lanjut ke Trakteer.id</span>
              <ExternalLink className="w-4 h-4 text-amber-400" />
            </a>
          </div>
        </div>
      )}

      {/* Documentation & Source Code Modal */}
      {showDocModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 lg:p-8 shadow-2xl border border-slate-100 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowDocModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-emerald-900 text-amber-400 flex items-center justify-center font-bold text-lg">
                WS
              </div>
              <div>
                <h3 className="font-extrabold text-slate-800 text-lg">Dokumentasi Resmi & Source Code</h3>
                <p className="text-xs text-slate-500">WaliSantri Portal — Open Source oleh MZF - 2026</p>
              </div>
            </div>

            <div className="space-y-4 text-xs text-slate-700 leading-relaxed">
              <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200">
                <h4 className="font-bold text-emerald-900 text-sm mb-1 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>Tentang Aplikasi & Open Source</span>
                </h4>
                <p>
                  <strong>WaliSantri Portal</strong> adalah web application komprehensif untuk portal komunikasi orang tua dan progress report santri terpadu di Pondok Pesantren. Proyek ini bersifat <strong>Open Source oleh MZF - 2026</strong> dan sepenuhnya gratis serta bebas iklan.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-800 text-sm mb-1">Tech Stack & Arsitektur Keamanan</h4>
                <ul className="list-disc pl-5 space-y-1 text-slate-600">
                  <li><strong>Frontend:</strong> React 18, Vite, TypeScript, Tailwind CSS, Lucide Icons.</li>
                  <li><strong>Database & Backend:</strong> Supabase (PostgreSQL, Row Level Security / RLS policies granular).</li>
                  <li><strong>Security by Design:</strong> Terproteksi dengan validasi Zod, pencegahan XSS/CSRF, audit log transaksi, dan isolasi data wali santri.</li>
                  <li><strong>Export PDF:</strong> jsPDF + jspdf-autotable untuk generate rapor digital terpadu santri.</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-slate-800 text-sm mb-1">Panduan Penggunaan Role (6 Role Pengguna)</h4>
                <ol className="list-decimal pl-5 space-y-1 text-slate-600">
                  <li><strong>Wali Santri:</strong> Memantau nilai, hafalan, kesehatan, keuangan, kedisiplinan anak secara real-time dan mengunduh rapor PDF.</li>
                  <li><strong>Ustadz / Guru:</strong> Menginput nilai akademik dan setoran hafalan Al-Quran.</li>
                  <li><strong>Petugas Kesehatan (UKS):</strong> Mencatat kunjungan klinik, diagnosis, dan pemberian obat.</li>
                  <li><strong>Bendahara:</strong> Mengelola tagihan SPP dan memverifikasi bukti pembayaran transfer.</li>
                  <li><strong>Admin Pondok:</strong> Mengelola seluruh data master santri, wali, dan pengumuman.</li>
                  <li><strong>Pimpinan Pesantren:</strong> Melihat dashboard keseluruhan dan audit log sistem.</li>
                </ol>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-[11px] text-slate-500">
                  Open Source oleh MZF - 2026. Bebas dimodifikasi & didistribusikan.
                </p>
                <button
                  onClick={handleDownloadCode}
                  className="w-full sm:w-auto bg-emerald-900 hover:bg-emerald-950 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition flex items-center justify-center gap-2 shadow"
                >
                  <Download className="w-4 h-4 text-amber-400" />
                  <span>{copied ? 'Berhasil Diunduh!' : 'Download Source Code (.zip/.md)'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
