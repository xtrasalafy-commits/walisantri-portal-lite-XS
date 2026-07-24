import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/db';
import { Wallet, Upload, CheckCircle } from 'lucide-react';
import { Pembayaran } from '../types';

export const KeuanganPage: React.FC = () => {
  const { currentUser, activeSantri } = useAuth();
  const [pembayaranList, setPembayaranList] = useState<Pembayaran[]>(() => db.getPembayaran());
  const [selectedPay, setSelectedPay] = useState<Pembayaran | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const santriPay = pembayaranList.filter(p => p.santri_id === activeSantri?.id);
  const totalTunggakan = santriPay.filter(p => p.status === 'Belum Lunas').reduce((acc, p) => acc + p.nominal, 0);

  const handleUploadProof = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPay) return;

    const updated = pembayaranList.map(p => {
      if (p.id === selectedPay.id) {
        return {
          ...p,
          status: 'Menunggu Verifikasi' as const,
          bukti_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=400',
          tanggal_bayar: new Date().toISOString().split('T')[0]
        };
      }
      return p;
    });

    db.savePembayaran(updated);
    setPembayaranList(updated);
    db.logAction(currentUser?.user_id || 'usr-wali-1', 'UPDATE', 'pembayaran', selectedPay.id, `Mengunggah bukti pembayaran untuk tagihan ${selectedPay.jenis_tagihan}`);

    setSuccessMsg('Bukti pembayaran berhasil diunggah dan sedang diverifikasi oleh Bendahara.');
    setShowUploadModal(false);
    setSelectedPay(null);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleVerify = (payId: string) => {
    const updated = pembayaranList.map(p => {
      if (p.id === payId) {
        return { ...p, status: 'Lunas' as const };
      }
      return p;
    });
    db.savePembayaran(updated);
    setPembayaranList(updated);
    db.logAction(currentUser?.user_id || 'usr-bendahara', 'UPDATE', 'pembayaran', payId, `Bendahara memverifikasi pembayaran tagihan.`);
  };

  const canVerify = currentUser?.role === 'admin' || currentUser?.role === 'bendahara';

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl shadow-xs border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="bg-purple-100 text-purple-800 font-bold px-3 py-1 rounded-full text-xs">
            Modul Keuangan & SPP
          </span>
          <h1 className="text-2xl font-extrabold text-slate-800 mt-2">Tagihan & Riwayat Pembayaran</h1>
          <p className="text-xs text-slate-500 mt-1">
            Kelola tagihan bulanan pondok, SPP, uang gedung, serta unggah bukti transfer.
          </p>
        </div>
        <div className="bg-rose-50 border border-rose-200 px-4 py-2.5 rounded-2xl">
          <p className="text-[11px] text-rose-700 font-bold uppercase">Total Tunggakan:</p>
          <p className="text-lg font-extrabold text-rose-800">Rp {totalTunggakan.toLocaleString('id-ID')}</p>
        </div>
      </div>

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Pembayaran Table */}
      <div className="bg-white rounded-3xl shadow-xs border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <Wallet className="w-5 h-5 text-purple-700" />
            <span>Daftar Tagihan Santri: {activeSantri?.nama_lengkap}</span>
          </h3>
          <span className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full font-medium">
            Total: {santriPay.length} Tagihan
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase font-semibold">
              <tr>
                <th className="p-4">Tanggal Tagihan</th>
                <th className="p-4">Jenis Tagihan</th>
                <th className="p-4">Nominal</th>
                <th className="p-4">Status</th>
                <th className="p-4">Tanggal Bayar</th>
                <th className="p-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {santriPay.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    Tidak ada tagihan keuangan saat ini.
                  </td>
                </tr>
              ) : (
                santriPay.map(p => (
                  <tr key={p.id} className="hover:bg-slate-50 transition">
                    <td className="p-4 font-bold text-slate-600">{p.tanggal_tagihan}</td>
                    <td className="p-4 font-bold text-slate-800">{p.jenis_tagihan}</td>
                    <td className="p-4 font-bold text-slate-900">Rp {p.nominal.toLocaleString('id-ID')}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full font-bold text-[11px] ${
                        p.status === 'Lunas' ? 'bg-emerald-100 text-emerald-800' : p.status === 'Menunggu Verifikasi' ? 'bg-amber-100 text-amber-900' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600">{p.tanggal_bayar || '-'}</td>
                    <td className="p-4 text-right">
                      {p.status === 'Belum Lunas' && currentUser?.role === 'wali' && (
                        <button
                          onClick={() => {
                            setSelectedPay(p);
                            setShowUploadModal(true);
                          }}
                          className="bg-emerald-900 hover:bg-emerald-950 text-white font-bold px-3 py-1.5 rounded-xl text-xs transition inline-flex items-center gap-1.5 shadow"
                        >
                          <Upload className="w-3.5 h-3.5 text-amber-400" />
                          <span>Bayar / Unggah Bukti</span>
                        </button>
                      )}
                      {p.status === 'Menunggu Verifikasi' && canVerify && (
                        <button
                          onClick={() => handleVerify(p.id)}
                          className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold px-3 py-1.5 rounded-xl text-xs transition inline-flex items-center gap-1.5 shadow"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>Verifikasi Lunas</span>
                        </button>
                      )}
                      {p.status === 'Lunas' && (
                        <span className="text-emerald-700 font-semibold flex items-center justify-end gap-1">
                          <CheckCircle className="w-4 h-4" /> Lunas
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Proof Modal */}
      {showUploadModal && selectedPay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-800 text-base">Unggah Bukti Pembayaran</h3>
              <button onClick={() => setShowUploadModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <div className="mb-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <p className="text-xs font-bold text-slate-800">{selectedPay.jenis_tagihan}</p>
              <p className="text-sm font-extrabold text-emerald-800 mt-1">Rp {selectedPay.nominal.toLocaleString('id-ID')}</p>
            </div>

            <form onSubmit={handleUploadProof} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Pilih Foto / Scan Bukti Transfer</label>
                <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center hover:border-emerald-700 transition cursor-pointer bg-slate-50">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-xs font-bold text-slate-700">Klik untuk unggah atau seret file ke sini</p>
                  <p className="text-[10px] text-slate-400 mt-1">PNG, JPG, PDF (Maks. 5MB)</p>
                  <input type="file" required accept="image/*" className="hidden" />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-900 hover:bg-emerald-950 text-white font-bold rounded-xl text-xs shadow"
                >
                  Kirim Bukti Pembayaran
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
