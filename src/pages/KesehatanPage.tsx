import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/db';
import { HeartPulse, Plus, CheckCircle } from 'lucide-react';
import { Kesehatan } from '../types';

export const KesehatanPage: React.FC = () => {
  const { currentUser, activeSantri } = useAuth();
  const [kesehatanList, setKesehatanList] = useState<Kesehatan[]>(() => db.getKesehatan());
  const [showAddModal, setShowAddModal] = useState(false);

  // Form state
  const [jenisKunjungan, setJenisKunjungan] = useState<'Sakit Ringan' | 'Rawat Inap UKS' | 'Kontrol Rutin' | 'Darurat'>('Sakit Ringan');
  const [diagnosis, setDiagnosis] = useState('Demam & Masuk Angin');
  const [obat, setObat] = useState('Paracetamol & Vitamin C');
  const [keterangan, setKeterangan] = useState('Istirahat di UKS selama 4 jam, sekarang sudah membaik');
  const [successMsg, setSuccessMsg] = useState('');

  const santriKes = kesehatanList.filter(k => k.santri_id === activeSantri?.id);

  const handleAddKesehatan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSantri) return;

    const newKes: Kesehatan = {
      id: `kes-${Date.now()}`,
      santri_id: activeSantri.id,
      tanggal: new Date().toISOString().split('T')[0],
      jenis_kunjungan: jenisKunjungan,
      diagnosis,
      obat,
      keterangan,
      petugas_id: currentUser?.user_id || 'usr-kes'
    };

    const updated = [newKes, ...kesehatanList];
    db.saveKesehatan(updated);
    setKesehatanList(updated);
    db.logAction(currentUser?.user_id || 'usr-kes', 'INSERT', 'kesehatan', newKes.id, `Menambahkan rekam medis ${diagnosis} untuk santri ${activeSantri.nama_lengkap}`);

    setSuccessMsg('Rekam medis kesehatan berhasil disimpan!');
    setShowAddModal(false);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const canInput = currentUser?.role === 'admin' || currentUser?.role === 'kesehatan';

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl shadow-xs border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full text-xs">
            Modul Kesehatan & UKS
          </span>
          <h1 className="text-2xl font-extrabold text-slate-800 mt-2">Riwayat Kesehatan & Kunjungan Klinik</h1>
          <p className="text-xs text-slate-500 mt-1">
            Pantau catatan medis, kunjungan UKS, diagnosis, dan pemberian obat santri.
          </p>
        </div>
        {canInput && activeSantri && (
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-emerald-900 hover:bg-emerald-950 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition flex items-center gap-2 shadow"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            <span>Catat Kunjungan UKS</span>
          </button>
        )}
      </div>

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Kesehatan Table */}
      <div className="bg-white rounded-3xl shadow-xs border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-emerald-700" />
            <span>Catatan Medis Santri: {activeSantri?.nama_lengkap}</span>
          </h3>
          <span className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full font-medium">
            Total: {santriKes.length} Kunjungan
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase font-semibold">
              <tr>
                <th className="p-4">Tanggal</th>
                <th className="p-4">Jenis Kunjungan</th>
                <th className="p-4">Diagnosis</th>
                <th className="p-4">Obat Diberikan</th>
                <th className="p-4">Keterangan Petugas UKS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {santriKes.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    Tidak ada catatan sakit. Santri dalam kondisi sehat walafiat.
                  </td>
                </tr>
              ) : (
                santriKes.map(k => (
                  <tr key={k.id} className="hover:bg-slate-50 transition">
                    <td className="p-4 font-bold text-slate-600">{k.tanggal}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full font-bold text-[11px] ${
                        k.jenis_kunjungan === 'Darurat' ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {k.jenis_kunjungan}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-slate-800">{k.diagnosis}</td>
                    <td className="p-4 text-slate-600">{k.obat}</td>
                    <td className="p-4 text-slate-600">{k.keterangan}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Kesehatan Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-800 text-base">Catat Kunjungan UKS Santri</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleAddKesehatan} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Jenis Kunjungan</label>
                <select
                  value={jenisKunjungan}
                  onChange={e => setJenisKunjungan(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                >
                  <option value="Sakit Ringan">Sakit Ringan</option>
                  <option value="Rawat Inap UKS">Rawat Inap UKS</option>
                  <option value="Kontrol Rutin">Kontrol Rutin</option>
                  <option value="Darurat">Darurat</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Diagnosis</label>
                <input
                  type="text"
                  value={diagnosis}
                  onChange={e => setDiagnosis(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Obat yang Diberikan</label>
                <input
                  type="text"
                  value={obat}
                  onChange={e => setObat(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Keterangan / Tindakan UKS</label>
                <textarea
                  value={keterangan}
                  onChange={e => setKeterangan(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-900 hover:bg-emerald-950 text-white font-bold rounded-xl text-xs shadow"
                >
                  Simpan Catatan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
