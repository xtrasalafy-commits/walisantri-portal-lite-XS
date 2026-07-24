import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/db';
import { Award, Plus, CheckCircle } from 'lucide-react';
import { SetoranHafalan } from '../types';

export const TahfidzPage: React.FC = () => {
  const { currentUser, activeSantri } = useAuth();
  const [hafalanList, setHafalanList] = useState<SetoranHafalan[]>(() => db.getHafalan());
  const [showAddModal, setShowAddModal] = useState(false);

  // Form state
  const [surah, setSurah] = useState('Al-Baqarah');
  const [ayatMulai, setAyatMulai] = useState(1);
  const [ayatSelesai, setAyatSelesai] = useState(25);
  const [nilaiKelancaran, setNilaiKelancaran] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [nilaiTajwid, setNilaiTajwid] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [nilaiMakhraj, setNilaiMakhraj] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [status, setStatus] = useState<'Lancar' | 'Mengulang' | 'Selesai Juz'>('Lancar');
  const [catatan, setCatatan] = useState('Hafalan sangat lancar dan tartil');
  const [successMsg, setSuccessMsg] = useState('');

  const santriHafalan = hafalanList.filter(h => h.santri_id === activeSantri?.id);

  const handleAddHafalan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSantri) return;

    const newHafalan: SetoranHafalan = {
      id: `haf-${Date.now()}`,
      santri_id: activeSantri.id,
      ustadz_id: currentUser?.user_id || 'usr-ustadz-1',
      tanggal: new Date().toISOString().split('T')[0],
      surah,
      ayat_mulai: Number(ayatMulai),
      ayat_selesai: Number(ayatSelesai),
      nilai_kelancaran: nilaiKelancaran,
      nilai_tajwid: nilaiTajwid,
      nilai_makhraj: nilaiMakhraj,
      status,
      catatan
    };

    const updated = [newHafalan, ...hafalanList];
    db.saveHafalan(updated);
    setHafalanList(updated);
    db.logAction(currentUser?.user_id || 'usr-ustadz-1', 'INSERT', 'setoran_hafalan', newHafalan.id, `Menambahkan setoran hafalan ${surah} (Ayat ${ayatMulai}-${ayatSelesai}) untuk santri ${activeSantri.nama_lengkap}`);

    setSuccessMsg('Setoran hafalan berhasil disimpan!');
    setShowAddModal(false);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const canInput = currentUser?.role === 'admin' || currentUser?.role === 'ustadz';

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl shadow-xs border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="bg-amber-100 text-amber-800 font-bold px-3 py-1 rounded-full text-xs">
            Modul Tahfidz Al-Quran
          </span>
          <h1 className="text-2xl font-extrabold text-slate-800 mt-2">Riwayat Setoran & Progress Hafalan</h1>
          <p className="text-xs text-slate-500 mt-1">
            Pantau hafalan per juz, surah, serta predikat tajwid dan kelancaran dari ustadz pengampu.
          </p>
        </div>
        {canInput && activeSantri && (
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-emerald-900 hover:bg-emerald-950 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition flex items-center gap-2 shadow"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            <span>Input Setoran Baru</span>
          </button>
        )}
      </div>

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Hafalan Table */}
      <div className="bg-white rounded-3xl shadow-xs border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-600" />
            <span>Riwayat Setoran Santri: {activeSantri?.nama_lengkap}</span>
          </h3>
          <span className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full font-medium">
            Total: {santriHafalan.length} Setoran
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase font-semibold">
              <tr>
                <th className="p-4">Tanggal</th>
                <th className="p-4">Surah & Ayat</th>
                <th className="p-4">Kelancaran</th>
                <th className="p-4">Tajwid</th>
                <th className="p-4">Makhraj</th>
                <th className="p-4">Status</th>
                <th className="p-4">Catatan Ustadz</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {santriHafalan.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500">
                    Belum ada riwayat setoran hafalan untuk santri ini.
                  </td>
                </tr>
              ) : (
                santriHafalan.map(h => (
                  <tr key={h.id} className="hover:bg-slate-50 transition">
                    <td className="p-4 font-bold text-slate-600">{h.tanggal}</td>
                    <td className="p-4 font-bold text-slate-800">{h.surah} (Ayat {h.ayat_mulai}-{h.ayat_selesai})</td>
                    <td className="p-4"><span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">{h.nilai_kelancaran}</span></td>
                    <td className="p-4"><span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">{h.nilai_tajwid}</span></td>
                    <td className="p-4"><span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">{h.nilai_makhraj}</span></td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full font-bold text-[11px] ${
                        h.status === 'Selesai Juz' ? 'bg-amber-100 text-amber-900' : h.status === 'Lancar' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {h.status}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600">{h.catatan}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Hafalan Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-800 text-base">Input Setoran Hafalan Baru</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleAddHafalan} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Nama Surah</label>
                <input
                  type="text"
                  value={surah}
                  onChange={e => setSurah(e.target.value)}
                  required
                  placeholder="Contoh: Al-Baqarah / An-Naba"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Ayat Mulai</label>
                  <input
                    type="number"
                    min="1"
                    value={ayatMulai}
                    onChange={e => setAyatMulai(Number(e.target.value))}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Ayat Selesai</label>
                  <input
                    type="number"
                    min="1"
                    value={ayatSelesai}
                    onChange={e => setAyatSelesai(Number(e.target.value))}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Kelancaran</label>
                  <select
                    value={nilaiKelancaran}
                    onChange={e => setNilaiKelancaran(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs"
                  >
                    <option value="A">A (Mumtaz)</option>
                    <option value="B">B (Jayyid)</option>
                    <option value="C">C (Maqbul)</option>
                    <option value="D">D (Rasib)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Tajwid</label>
                  <select
                    value={nilaiTajwid}
                    onChange={e => setNilaiTajwid(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs"
                  >
                    <option value="A">A (Mumtaz)</option>
                    <option value="B">B (Jayyid)</option>
                    <option value="C">C (Maqbul)</option>
                    <option value="D">D (Rasib)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Makhraj</label>
                  <select
                    value={nilaiMakhraj}
                    onChange={e => setNilaiMakhraj(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs"
                  >
                    <option value="A">A (Mumtaz)</option>
                    <option value="B">B (Jayyid)</option>
                    <option value="C">C (Maqbul)</option>
                    <option value="D">D (Rasib)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Status Setoran</label>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                >
                  <option value="Lancar">Lancar</option>
                  <option value="Mengulang">Mengulang (Muraja ah)</option>
                  <option value="Selesai Juz">Selesai Juz (Khatam Juz)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Catatan Ustadz</label>
                <textarea
                  value={catatan}
                  onChange={e => setCatatan(e.target.value)}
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
                  Simpan Setoran
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
