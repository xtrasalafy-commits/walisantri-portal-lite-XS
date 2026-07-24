import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/db';
import { Info, Plus, CheckCircle } from 'lucide-react';
import { Pengumuman } from '../types';

export const PengumumanPage: React.FC = () => {
  const { currentUser } = useAuth();
  const [pengumumanList, setPengumumanList] = useState<Pengumuman[]>(() => db.getPengumuman());
  const [showAddModal, setShowAddModal] = useState(false);

  // Form state
  const [judul, setJudul] = useState('');
  const [isi, setIsi] = useState('');
  const [ditujukanKe, setDitujukanKe] = useState<'semua' | 'wali' | 'santri_tertentu'>('wali');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddPengumuman = (e: React.FormEvent) => {
    e.preventDefault();
    const newPeng: Pengumuman = {
      id: `peng-${Date.now()}`,
      judul,
      isi,
      tanggal: new Date().toISOString().split('T')[0],
      ditujukan_ke: ditujukanKe,
      created_by: currentUser?.nama_lengkap || 'Administrator'
    };

    const updated = [newPeng, ...pengumumanList];
    db.savePengumuman(updated);
    setPengumumanList(updated);
    db.logAction(currentUser?.user_id || 'usr-admin', 'INSERT', 'pengumuman', newPeng.id, `Membuat pengumuman baru: ${judul}`);

    setSuccessMsg('Pengumuman berhasil diterbitkan!');
    setShowAddModal(false);
    setJudul('');
    setIsi('');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const canCreate = currentUser?.role === 'admin' || currentUser?.role === 'ustadz';

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl shadow-xs border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="bg-blue-100 text-blue-800 font-bold px-3 py-1 rounded-full text-xs">
            Modul Pengumuman Pesantren
          </span>
          <h1 className="text-2xl font-extrabold text-slate-800 mt-2">Informasi & Pengumuman Resmi</h1>
          <p className="text-xs text-slate-500 mt-1">
            Pengumuman penting seputar kegiatan pondok, jadwal ujian, dan libur santri.
          </p>
        </div>
        {canCreate && (
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-emerald-900 hover:bg-emerald-950 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition flex items-center gap-2 shadow"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            <span>Buat Pengumuman</span>
          </button>
        )}
      </div>

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pengumumanList.map(p => (
          <div key={p.id} className="bg-white p-6 rounded-3xl shadow-xs border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full">
                  {p.tanggal}
                </span>
                <span className="text-[10px] bg-slate-100 text-slate-600 font-semibold px-2.5 py-1 rounded-full capitalize">
                  Untuk: {p.ditujukan_ke}
                </span>
              </div>
              <h3 className="font-bold text-slate-800 text-base mb-2">{p.judul}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{p.isi}</p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-400">
              <Info className="w-4 h-4 text-emerald-700" />
              <span>Diterbitkan oleh: <strong className="text-slate-700">{p.created_by}</strong></span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Pengumuman Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-800 text-base">Buat Pengumuman Baru</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleAddPengumuman} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Judul Pengumuman</label>
                <input
                  type="text"
                  value={judul}
                  onChange={e => setJudul(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Ditujukan Ke</label>
                <select
                  value={ditujukanKe}
                  onChange={e => setDitujukanKe(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                >
                  <option value="wali">Wali Santri</option>
                  <option value="semua">Semua Pengguna</option>
                  <option value="santri_tertentu">Santri Tertentu</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Isi Pengumuman</label>
                <textarea
                  value={isi}
                  onChange={e => setIsi(e.target.value)}
                  rows={4}
                  required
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
                  Terbitkan Pengumuman
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
