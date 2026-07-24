import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/db';
import { BookOpen, Plus, CheckCircle } from 'lucide-react';
import { NilaiAkademik } from '../types';

export const AkademikPage: React.FC = () => {
  const { currentUser, activeSantri } = useAuth();
  const [nilaiList, setNilaiList] = useState<NilaiAkademik[]>(() => db.getNilai());
  const [showAddModal, setShowAddModal] = useState(false);

  // Form state
  const [mataPelajaran, setMataPelajaran] = useState('Al-Qur an Hadits');
  const [nilai, setNilai] = useState<number>(90);
  const [semester, setSemester] = useState('2025/2026 Ganjil');
  const [keterangan, setKeterangan] = useState('Sangat baik');
  const [successMsg, setSuccessMsg] = useState('');

  const santriNilai = nilaiList.filter(n => n.santri_id === activeSantri?.id);

  const handleAddNilai = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSantri) return;

    const newNilai: NilaiAkademik = {
      id: `n-${Date.now()}`,
      santri_id: activeSantri.id,
      mata_pelajaran: mataPelajaran,
      nilai: Number(nilai),
      semester,
      tanggal: new Date().toISOString().split('T')[0],
      keterangan
    };

    const updated = [newNilai, ...nilaiList];
    db.saveNilai(updated);
    setNilaiList(updated);
    db.logAction(currentUser?.user_id || 'usr-ustadz-1', 'INSERT', 'nilai_akademik', newNilai.id, `Menambahkan nilai ${mataPelajaran} (${nilai}) untuk santri ${activeSantri.nama_lengkap}`);

    setSuccessMsg('Nilai akademik berhasil disimpan!');
    setShowAddModal(false);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const canInput = currentUser?.role === 'admin' || currentUser?.role === 'ustadz';

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl shadow-xs border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full text-xs">
            Modul Akademik
          </span>
          <h1 className="text-2xl font-extrabold text-slate-800 mt-2">Daftar Nilai & Rapor Akademik</h1>
          <p className="text-xs text-slate-500 mt-1">
            Pantau perkembangan nilai mata pelajaran santri per semester.
          </p>
        </div>
        {canInput && activeSantri && (
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-emerald-900 hover:bg-emerald-950 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition flex items-center gap-2 shadow"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            <span>Input Nilai Baru</span>
          </button>
        )}
      </div>

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Nilai Table */}
      <div className="bg-white rounded-3xl shadow-xs border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-700" />
            <span>Rekapitulasi Nilai Santri: {activeSantri?.nama_lengkap}</span>
          </h3>
          <span className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full font-medium">
            Total: {santriNilai.length} Mata Pelajaran
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase font-semibold">
              <tr>
                <th className="p-4">No</th>
                <th className="p-4">Mata Pelajaran</th>
                <th className="p-4">Semester</th>
                <th className="p-4">Tanggal Input</th>
                <th className="p-4">Nilai</th>
                <th className="p-4">Keterangan Ustadz</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {santriNilai.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    Belum ada data nilai akademik untuk santri ini.
                  </td>
                </tr>
              ) : (
                santriNilai.map((n, idx) => (
                  <tr key={n.id} className="hover:bg-slate-50 transition">
                    <td className="p-4 font-bold text-slate-600">{idx + 1}</td>
                    <td className="p-4 font-bold text-slate-800">{n.mata_pelajaran}</td>
                    <td className="p-4 text-slate-600">{n.semester}</td>
                    <td className="p-4 text-slate-600">{n.tanggal}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-lg font-bold text-xs ${
                        n.nilai >= 90 ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {n.nilai}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600">{n.keterangan}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Nilai Modal for Ustadz/Admin */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-800 text-base">Input Nilai Akademik Santri</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleAddNilai} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Mata Pelajaran</label>
                <select
                  value={mataPelajaran}
                  onChange={e => setMataPelajaran(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                >
                  <option value="Al-Qur an Hadits">Al-Qur an Hadits</option>
                  <option value="Fiqih Ibadah">Fiqih Ibadah</option>
                  <option value="Aqidah Akhlak">Aqidah Akhlak</option>
                  <option value="Bahasa Arab">Bahasa Arab</option>
                  <option value="Bahasa Inggris">Bahasa Inggris</option>
                  <option value="Matematika">Matematika</option>
                  <option value="Ilmu Pengetahuan Alam">Ilmu Pengetahuan Alam</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Semester</label>
                <input
                  type="text"
                  value={semester}
                  onChange={e => setSemester(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Nilai (0-100)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={nilai}
                  onChange={e => setNilai(Number(e.target.value))}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Keterangan / Catatan Ustadz</label>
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
                  Simpan Nilai
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
