import React from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/db';
import { ShieldAlert, Award, AlertCircle } from 'lucide-react';

export const DisiplinPage: React.FC = () => {
  const { activeSantri } = useAuth();
  const ppList = db.getPelanggaranPrestasi().filter(p => p.santri_id === activeSantri?.id);

  const totalPoin = ppList.reduce((acc, p) => acc + p.poin, 0);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl shadow-xs border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="bg-amber-100 text-amber-900 font-bold px-3 py-1 rounded-full text-xs">
            Modul Kedisiplinan & Akhlak
          </span>
          <h1 className="text-2xl font-extrabold text-slate-800 mt-2">Catatan Prestasi & Pelanggaran</h1>
          <p className="text-xs text-slate-500 mt-1">
            Pantau kedisiplinan, poin pelanggaran, serta penghargaan prestasi santri selama di pondok.
          </p>
        </div>
        <div className={`px-4 py-2.5 rounded-2xl border ${totalPoin >= 0 ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
          <p className="text-[11px] font-bold uppercase">Akumulasi Poin Akhlak:</p>
          <p className="text-lg font-extrabold">{totalPoin} Poin</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xs border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-600" />
            <span>Riwayat Perilaku Santri: {activeSantri?.nama_lengkap}</span>
          </h3>
          <span className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full font-medium">
            Total: {ppList.length} Catatan
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase font-semibold">
              <tr>
                <th className="p-4">Tanggal</th>
                <th className="p-4">Jenis</th>
                <th className="p-4">Kategori / Peristiwa</th>
                <th className="p-4">Poin</th>
                <th className="p-4">Keterangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ppList.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    Belum ada catatan pelanggaran atau prestasi. Santri berakhlak sangat baik!
                  </td>
                </tr>
              ) : (
                ppList.map(p => (
                  <tr key={p.id} className="hover:bg-slate-50 transition">
                    <td className="p-4 font-bold text-slate-600">{p.tanggal}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full font-bold text-[11px] inline-flex items-center gap-1 ${
                        p.jenis === 'prestasi' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {p.jenis === 'prestasi' ? <Award className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                        {p.jenis.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-slate-800">{p.kategori}</td>
                    <td className="p-4">
                      <span className={`font-extrabold ${p.poin > 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {p.poin > 0 ? `+${p.poin}` : p.poin}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600">{p.keterangan}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
