import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/db';
import { 
  BookOpen, Award, HeartPulse, Wallet, ShieldAlert, Bell, LogOut, 
  Layers, Info, Menu, X
} from 'lucide-react';
import { Role } from '../types';

export const Layout: React.FC = () => {
  const { currentUser, currentWaliSantriList, activeSantri, setActiveSantri, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Get notifications for current user
  const notifs = db.getNotifikasi().filter(n => n.user_id === currentUser?.user_id);
  const unreadCount = notifs.filter(n => !n.dibaca).length;

  const markAllRead = () => {
    const all = db.getNotifikasi();
    const updated = all.map(n => n.user_id === currentUser?.user_id ? { ...n, dibaca: true } : n);
    db.saveNotifikasi(updated);
  };

  const getRoleBadge = (role: Role) => {
    switch (role) {
      case 'admin': return { label: 'Admin Pondok', bg: 'bg-blue-100 text-blue-800' };
      case 'ustadz': return { label: 'Ustadz / Guru', bg: 'bg-emerald-100 text-emerald-800' };
      case 'kesehatan': return { label: 'Petugas UKS', bg: 'bg-amber-100 text-amber-800' };
      case 'bendahara': return { label: 'Bendahara', bg: 'bg-purple-100 text-purple-800' };
      case 'pimpinan': return { label: 'Pimpinan Pesantren', bg: 'bg-rose-100 text-rose-800' };
      case 'wali': return { label: 'Wali Santri', bg: 'bg-emerald-700 text-amber-200' };
      default: return { label: role, bg: 'bg-slate-100 text-slate-800' };
    }
  };

  const roleInfo = currentUser ? getRoleBadge(currentUser.role) : { label: '', bg: '' };

  const menuItems = [
    { label: 'Dashboard Utama', path: '/dashboard', icon: Layers, roles: ['admin', 'ustadz', 'kesehatan', 'bendahara', 'wali', 'pimpinan'] },
    { label: 'Nilai & Akademik', path: '/akademik', icon: BookOpen, roles: ['admin', 'ustadz', 'wali', 'pimpinan'] },
    { label: 'Hafalan & Tahfidz', path: '/tahfidz', icon: Award, roles: ['admin', 'ustadz', 'wali', 'pimpinan'] },
    { label: 'Kesehatan Santri', path: '/kesehatan', icon: HeartPulse, roles: ['admin', 'kesehatan', 'wali', 'pimpinan'] },
    { label: 'Keuangan & SPP', path: '/keuangan', icon: Wallet, roles: ['admin', 'bendahara', 'wali', 'pimpinan'] },
    { label: 'Kedisiplinan & Prestasi', path: '/disiplin', icon: ShieldAlert, roles: ['admin', 'ustadz', 'wali', 'pimpinan'] },
    { label: 'Pengumuman Pondok', path: '/pengumuman', icon: Info, roles: ['admin', 'ustadz', 'kesehatan', 'bendahara', 'wali', 'pimpinan'] },
  ];

  const filteredMenu = menuItems.filter(item => currentUser && item.roles.includes(currentUser.role));

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">

      <div className="flex flex-1 relative">
        {/* Sidebar for Desktop */}
        <aside className="hidden lg:flex flex-col w-64 bg-emerald-900 text-white shadow-xl z-20">
          <div className="p-5 border-b border-emerald-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center font-bold text-emerald-950 text-xl shadow-lg">
              WS
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight text-amber-100">WaliSantri</h1>
              <p className="text-xs text-emerald-300">Portal Pesantren Terpadu</p>
            </div>
          </div>

          {/* Active Santri Selector (for Wali or All roles) */}
          {currentWaliSantriList.length > 0 && (
            <div className="p-3 mx-3 my-3 bg-emerald-950/70 rounded-xl border border-emerald-800">
              <label className="text-[11px] text-emerald-300 font-semibold uppercase tracking-wider block mb-1">
                {currentUser?.role === 'wali' ? 'Anak yang Dipantau:' : 'Pilih Santri:'}
              </label>
              <select
                value={activeSantri?.id || ''}
                onChange={e => {
                  const found = currentWaliSantriList.find(s => s.id === e.target.value);
                  if (found) setActiveSantri(found);
                }}
                className="w-full bg-emerald-900 text-amber-100 text-xs rounded-lg p-2 border border-emerald-700 focus:outline-none focus:ring-1 focus:ring-amber-400"
              >
                {currentWaliSantriList.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.nama_lengkap} ({s.kelas})
                  </option>
                ))}
              </select>
            </div>
          )}

          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {filteredMenu.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive 
                      ? 'bg-amber-500 text-emerald-950 font-bold shadow-md' 
                      : 'text-emerald-100 hover:bg-emerald-800/80 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-950' : 'text-amber-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-emerald-800 bg-emerald-950/40">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full bg-emerald-800 flex items-center justify-center font-bold text-amber-300">
                {currentUser?.nama_lengkap?.charAt(0) || 'U'}
              </div>
              <div className="overflow-hidden flex-1">
                <p className="text-xs font-bold text-white truncate">{currentUser?.nama_lengkap}</p>
                <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold mt-0.5 ${roleInfo.bg}`}>
                  {roleInfo.label}
                </span>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full flex items-center justify-center gap-2 bg-emerald-900 hover:bg-rose-800 text-emerald-200 hover:text-white text-xs py-2 rounded-lg transition border border-emerald-800"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar Sistem
            </button>
          </div>
        </aside>

        {/* Mobile Sidebar Modal */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
            <div className="relative w-72 bg-emerald-900 text-white flex flex-col h-full shadow-2xl z-10">
              <div className="p-4 border-b border-emerald-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center font-bold text-emerald-950">
                    WS
                  </div>
                  <span className="font-bold text-amber-100">WaliSantri Portal</span>
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="text-emerald-200 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {currentWaliSantriList.length > 0 && (
                <div className="p-3 mx-3 my-3 bg-emerald-950/70 rounded-xl border border-emerald-800">
                  <label className="text-[11px] text-emerald-300 font-semibold uppercase tracking-wider block mb-1">
                    Anak yang Dipantau:
                  </label>
                  <select
                    value={activeSantri?.id || ''}
                    onChange={e => {
                      const found = currentWaliSantriList.find(s => s.id === e.target.value);
                      if (found) setActiveSantri(found);
                    }}
                    className="w-full bg-emerald-900 text-amber-100 text-xs rounded-lg p-2 border border-emerald-700"
                  >
                    {currentWaliSantriList.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.nama_lengkap} ({s.kelas})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {filteredMenu.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <button
                      key={item.path}
                      onClick={() => {
                        navigate(item.path);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                        isActive 
                          ? 'bg-amber-500 text-emerald-950 font-bold' 
                          : 'text-emerald-100 hover:bg-emerald-800'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-amber-400" />
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              <div className="p-4 border-t border-emerald-800">
                <button
                  onClick={logout}
                  className="w-full flex items-center justify-center gap-2 bg-rose-800 text-white text-xs py-2 rounded-lg"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Keluar Sistem
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Navigation Bar */}
          <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-4 lg:px-8 py-3 flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              >
                <Menu className="w-6 h-6" />
              </button>
              <div>
                <h2 className="text-base lg:text-lg font-bold text-slate-800 tracking-tight">
                  Pondok Pesantren Darul Ulum Terpadu
                </h2>
                <p className="text-xs text-slate-500 hidden sm:block">
                  Sistem Informasi Komunikasi & Progress Report Santri
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  className="relative p-2 rounded-full text-slate-600 hover:bg-slate-100 transition"
                  title="Notifikasi"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-rose-600 text-white font-bold text-[10px] rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 overflow-hidden">
                    <div className="p-3 bg-emerald-900 text-white flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-amber-400" />
                        <span className="font-bold text-sm">Notifikasi Terbaru</span>
                      </div>
                      {unreadCount > 0 && (
                        <button 
                          onClick={markAllRead} 
                          className="text-xs text-amber-300 hover:underline"
                        >
                          Tandai dibaca
                        </button>
                      )}
                    </div>
                    <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                      {notifs.length === 0 ? (
                        <p className="p-4 text-center text-xs text-slate-500">Tidak ada notifikasi saat ini.</p>
                      ) : (
                        notifs.map(n => (
                          <div key={n.id} className={`p-3 transition ${n.dibaca ? 'bg-white' : 'bg-amber-50/50'}`}>
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-xs font-bold text-slate-800">{n.judul}</p>
                              <span className="text-[10px] text-slate-400">{n.created_at.substring(11, 16)}</span>
                            </div>
                            <p className="text-xs text-slate-600 mt-1">{n.pesan}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* User Profile Pill */}
              <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
                <div className="w-7 h-7 rounded-full bg-emerald-800 text-amber-300 font-bold text-xs flex items-center justify-center">
                  {currentUser?.nama_lengkap?.charAt(0) || 'U'}
                </div>
                <div className="text-left hidden md:block">
                  <p className="text-xs font-bold text-slate-800 leading-tight">{currentUser?.nama_lengkap}</p>
                  <span className="text-[10px] text-emerald-700 font-semibold capitalize">{currentUser?.role}</span>
                </div>
              </div>
            </div>
          </header>

          {/* Subheader banner for active santri if applicable */}
          {activeSantri && (
            <div className="bg-emerald-800 text-white px-4 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs border-t border-emerald-700 shadow-inner">
              <div className="flex items-center gap-3">
                <span className="bg-amber-500 text-emerald-950 font-bold px-2 py-0.5 rounded text-[10px]">SANTRI AKTIF</span>
                <span className="font-bold text-sm text-amber-100">{activeSantri.nama_lengkap}</span>
                <span className="text-emerald-200">| NIS: {activeSantri.nis}</span>
                <span className="hidden md:inline bg-emerald-900 px-2 py-0.5 rounded text-emerald-200">Kelas: {activeSantri.kelas}</span>
                <span className="hidden md:inline bg-emerald-900 px-2 py-0.5 rounded text-emerald-200">Kamar: {activeSantri.kamar}</span>
                <span className="hidden lg:inline bg-emerald-900 px-2 py-0.5 rounded text-emerald-200">Halaqah: {activeSantri.halaqah}</span>
              </div>
              <div className="text-amber-200 font-medium">
                Status: <span className="text-white font-bold">{activeSantri.status}</span>
              </div>
            </div>
          )}

          {/* Page Content */}
          <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};
