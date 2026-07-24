import React from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/db';
import { 
  BookOpen, Award, HeartPulse, Wallet, ShieldAlert, FileText, 
  TrendingUp, Sparkles, ArrowUpRight
} from 'lucide-react';
import { generateRaporPDF } from '../utils/pdfGenerator';
import { useNavigate } from 'react-router-dom';

export const DashboardPage: React.FC = () => {
  const { currentUser, activeSantri } = useAuth();
  const navigate = useNavigate();

  const nilaiList = db.getNilai();
  const hafalanList = db.getHafalan();
  const kesehatanList = db.getKesehatan();
  const pembayaranList = db.getPembayaran();
  const ppList = db.getPelanggaranPrestasi();
  const pengumumanList = db.getPengumuman();

  // If role is admin, ustadz, kes, bendahara, pimpinan and they are viewing overview
  if (currentUser?.role === 'admin' || currentUser?.role === 'pimpinan') {
    const santriList = db.getSantri();
    const totalSantri = santriList.length;
    const totalWali = db.getWali().length;
    const totalTagihanBelumLunas = pembayaranList.filter(p => p.status === 'Belum Lunas').reduce((acc, p) => acc + p.nominal, 0);

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 text-white p-6 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="bg-amber-500 text-emerald-950 font-bold px-3 py-1 rounded-full text-xs">
              Dashboard {currentUser.role === 'admin' ? 'Administrator' : 'Pimpinan Pesantren'}
            </span>
            <h1 className="text-2xl font-extrabold mt-2 text-amber-100">Selamat Datang, {currentUser.nama_lengkap}</h1>
            <p className="text-sm text-emerald-200 mt-1">
              Ringkasan operasional Pondok Pesantren Darul Ulum Terpadu secara real-time.
            </p>
          </div>
          <button
            onClick={() => navigate('/akademik')}
            className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold px-4 py-2.5 rounded-xl text-xs transition flex items-center gap-2 shadow"
          >
            <span>Kelola Data Santri</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200 flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center font-bold text-xl">
              👦
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Total Santri Aktif</p>
              <h3 className="text-xl font-bold text-slate-800">{totalSantri} Santri</h3>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 text-blue-800 rounded-2xl flex items-center justify-center font-bold text-xl">
              👨‍👩‍👧
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Total Wali Santri</p>
              <h3 className="text-xl font-bold text-slate-800">{totalWali} Wali</h3>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200 flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center font-bold text-xl">
              💰
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Tunggakan Keuangan</p>
              <h3 className="text-lg font-bold text-slate-800">Rp {totalTagihanBelumLunas.toLocaleString('id-ID')}</h3>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200 flex items-center gap-4">
            <div className="w-12 h-12 bg-rose-100 text-rose-800 rounded-2xl flex items-center justify-center font-bold text-xl">
              📢
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Pengumuman Aktif</p>
              <h3 className="text-xl font-bold text-slate-800">{pengumumanList.length} Pengumuman</h3>
            </div>
          </div>
        </div>

        {/* Audit Log preview */}
        <div className="bg-white rounded-2xl shadow-xs border border-slate-200 p-6">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-emerald-700" />
            <span>Audit Log & Keamanan Sistem (RLS Active)</span>
          </h3>
          <div className="space-y-3">
            {db.getAuditLog().slice(0, 5).map(log => (
              <div key={log.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center justify-between">
                <div>
                  <span className="font-bold text-emerald-800">[{log.aksi}]</span> <span className="text-slate-700">{log.deskripsi}</span>
                </div>
                <span className="text-slate-400 text-[11px]">{log.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // If role is ustadz, kesehatan, or bendahara
  if (currentUser?.role === 'ustadz' || currentUser?.role === 'kesehatan' || currentUser?.role === 'bendahara') {
    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 text-white p-6 rounded-3xl shadow-xl">
          <span className="bg-amber-500 text-emerald-950 font-bold px-3 py-1 rounded-full text-xs capitalize">
            Dashboard {currentUser.role}
          </span>
          <h1 className="text-2xl font-extrabold mt-2 text-amber-100">Selamat Datang, {currentUser.nama_lengkap}</h1>
          <p className="text-sm text-emerald-200 mt-1">
            Gunakan menu navigasi di samping untuk input nilai, hafalan, pemeriksaan kesehatan, atau verifikasi pembayaran.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            onClick={() => navigate('/akademik')}
            className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200 hover:shadow-md transition cursor-pointer"
          >
            <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center font-bold text-xl mb-4">
              📚
            </div>
            <h3 className="font-bold text-slate-800 text-lg">Input Nilai & Akademik</h3>
            <p className="text-xs text-slate-500 mt-1">Catat dan perbarui nilai mata pelajaran santri per semester.</p>
          </div>

          <div 
            onClick={() => navigate('/tahfidz')}
            className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200 hover:shadow-md transition cursor-pointer"
          >
            <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center font-bold text-xl mb-4">
              🌟
            </div>
            <h3 className="font-bold text-slate-800 text-lg">Input Setoran Tahfidz</h3>
            <p className="text-xs text-slate-500 mt-1">Rekam setoran hafalan Al-Quran surah, ayat, dan predikat tajwid.</p>
          </div>

          <div 
            onClick={() => navigate('/keuangan')}
            className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200 hover:shadow-md transition cursor-pointer"
          >
            <div className="w-12 h-12 bg-purple-100 text-purple-800 rounded-2xl flex items-center justify-center font-bold text-xl mb-4">
              💳
            </div>
            <h3 className="font-bold text-slate-800 text-lg">Kelola Tagihan & SPP</h3>
            <p className="text-xs text-slate-500 mt-1">Verifikasi bukti pembayaran dan kelola tagihan bulanan santri.</p>
          </div>
        </div>
      </div>
    );
  }

  // Default Wali Santri Dashboard
  if (!activeSantri) {
    return (
      <div className="p-8 text-center bg-white rounded-2xl shadow-xs">
        <p className="text-slate-600">Tidak ada data santri yang terhubung dengan akun Anda.</p>
      </div>
    );
  }

  const santriNilai = nilaiList.filter(n => n.santri_id === activeSantri.id);
  const santriHafalan = hafalanList.filter(h => h.santri_id === activeSantri.id);
  const santriKes = kesehatanList.filter(k => k.santri_id === activeSantri.id);
  const santriPay = pembayaranList.filter(p => p.santri_id === activeSantri.id);

  const avgNilai = santriNilai.length > 0 
    ? (santriNilai.reduce((acc, n) => acc + n.nilai, 0) / santriNilai.length).toFixed(1)
    : '0';

  const pendingBills = santriPay.filter(p => p.status === 'Belum Lunas' || p.status === 'Menunggu Verifikasi');
  const totalTunggakan = pendingBills.reduce((acc, p) => acc + p.nominal, 0);

  const lastHafalan = santriHafalan[0];
  const lastKes = santriKes[0];

  const handleDownloadRapor = () => {
    generateRaporPDF(activeSantri, nilaiList, hafalanList, kesehatanList, pembayaranList, ppList);
  };

  return (
    <div className="space-y-6">
      {/* Welcome & Action Banner */}
      <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 text-white p-6 lg:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div>
          <span className="bg-amber-500 text-emerald-950 font-bold px-3 py-1 rounded-full text-xs">
            Portal Wali Santri
          </span>
          <h1 className="text-2xl lg:text-3xl font-extrabold mt-2 text-amber-100">
            {activeSantri.nama_lengkap}
          </h1>
          <p className="text-sm text-emerald-200 mt-1">
            NIS: {activeSantri.nis} | Kelas: {activeSantri.kelas} | Kamar: {activeSantri.kamar}
          </p>
        </div>
        <button
          onClick={handleDownloadRapor}
          className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold px-5 py-3 rounded-2xl text-sm transition flex items-center gap-2 shadow-lg hover:scale-105"
        >
          <FileText className="w-4 h-4" />
          <span>Unduh Rapor Digital (PDF)</span>
        </button>
      </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-medium">Status Kesehatan</p>
            <h3 className="text-base font-bold text-slate-800 mt-1">
              {lastKes ? lastKes.diagnosis : 'Sehat / Prima'}
            </h3>
            <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium mt-1 inline-block">
              {lastKes ? lastKes.jenis_kunjungan : 'UKS Normal'}
            </span>
          </div>
          <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center font-bold">
            <HeartPulse className="w-6 h-6 text-emerald-700" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-medium">Hafalan Terbaru</p>
            <h3 className="text-base font-bold text-slate-800 mt-1">
              {lastHafalan ? lastHafalan.surah : 'Belum ada'}
            </h3>
            <span className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded font-medium mt-1 inline-block">
              {lastHafalan ? `Ayat ${lastHafalan.ayat_mulai}-${lastHafalan.ayat_selesai}` : 'Mulai setor'}
            </span>
          </div>
          <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center font-bold">
            <Award className="w-6 h-6 text-amber-700" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-medium">Tagihan Tertunggak</p>
            <h3 className="text-base font-bold text-rose-700 mt-1">
              Rp {totalTunggakan.toLocaleString('id-ID')}
            </h3>
            <span className="text-[10px] text-rose-700 bg-rose-50 px-2 py-0.5 rounded font-medium mt-1 inline-block">
              {pendingBills.length} Tagihan Belum Lunas
            </span>
          </div>
          <div className="w-12 h-12 bg-rose-100 text-rose-800 rounded-2xl flex items-center justify-center font-bold">
            <Wallet className="w-6 h-6 text-rose-700" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-medium">Rata-Rata Nilai</p>
            <h3 className="text-xl font-bold text-emerald-800 mt-1">
              {avgNilai} <span className="text-xs font-normal text-slate-500">/ 100</span>
            </h3>
            <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium mt-1 inline-block">
              Semester Ganjil
            </span>
          </div>
          <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center font-bold">
            <TrendingUp className="w-6 h-6 text-emerald-700" />
          </div>
        </div>
      </div>

      {/* Tahfidz & Academic Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tahfidz Visual Preview */}
        <div className="bg-white p-6 rounded-3xl shadow-xs border border-slate-200 lg:col-span-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-600" />
                <span>Progress Tahfidz (Juz 30 & 1)</span>
              </h3>
              <button onClick={() => navigate('/tahfidz')} className="text-xs text-emerald-700 hover:underline font-semibold">
                Detail
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200">
                <div className="flex justify-between items-center text-xs mb-1">
                  <span className="font-bold text-emerald-900">Juz 1 (Al-Baqarah)</span>
                  <span className="text-emerald-700 font-bold">Khatam</span>
                </div>
                <div className="w-full bg-emerald-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-600 h-full w-full" />
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="flex justify-between items-center text-xs mb-1">
                  <span className="font-bold text-slate-800">Juz 30 (Amma)</span>
                  <span className="text-slate-600 font-bold">90%</span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[90%]" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-amber-50 rounded-2xl border border-amber-200 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-900 leading-relaxed">
              Santri menunjukkan hafalan yang sangat lancar dan tartil pada bulan ini.
            </p>
          </div>
        </div>

        {/* Academic Grades Table Preview */}
        <div className="bg-white p-6 rounded-3xl shadow-xs border border-slate-200 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-700" />
              <span>Nilai Akademik Terbaru</span>
            </h3>
            <button onClick={() => navigate('/akademik')} className="text-xs text-emerald-700 hover:underline font-semibold">
              Lihat Semua
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase font-semibold">
                <tr>
                  <th className="p-3">Mata Pelajaran</th>
                  <th className="p-3">Semester</th>
                  <th className="p-3">Nilai</th>
                  <th className="p-3">Keterangan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {santriNilai.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-slate-500">Belum ada data nilai akademik.</td>
                  </tr>
                ) : (
                  santriNilai.slice(0, 4).map(n => (
                    <tr key={n.id} className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-slate-800">{n.mata_pelajaran}</td>
                      <td className="p-3 text-slate-600">{n.semester}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded font-bold ${n.nilai >= 90 ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'}`}>
                          {n.nilai}
                        </span>
                      </td>
                      <td className="p-3 text-slate-600">{n.keterangan}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Announcements Section */}
      <div className="bg-white p-6 rounded-3xl shadow-xs border border-slate-200">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-emerald-700" />
          <span>Pengumuman Terbaru Pondok Pesantren</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pengumumanList.slice(0, 3).map(p => (
            <div key={p.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col justify-between">
              <div>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                  {p.tanggal}
                </span>
                <h4 className="font-bold text-slate-800 text-sm mt-2">{p.judul}</h4>
                <p className="text-xs text-slate-600 mt-1 line-clamp-3">{p.isi}</p>
              </div>
              <p className="text-[10px] text-slate-400 mt-4">Oleh: {p.created_by}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
