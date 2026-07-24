import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Lock, Mail, ArrowRight, UserCheck } from 'lucide-react';
import { Role } from '../types';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('wali@pesantren.id');
  const [password, setPassword] = useState('********');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = login(email);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Email atau password tidak valid. Silakan coba lagi.');
    }
  };

  const handleQuickLogin = (role: Role, roleEmail: string) => {
    setEmail(roleEmail);
    const success = login(roleEmail, role);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background Decorative Islamic Patterns / Glows */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-800/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 z-10">
        <div className="bg-emerald-900 p-8 text-center text-white relative">
          <div className="w-16 h-16 bg-amber-500 rounded-2xl mx-auto flex items-center justify-center font-bold text-emerald-950 text-2xl shadow-xl mb-4">
            WS
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-amber-100">WaliSantri Portal</h1>
          <p className="text-xs text-emerald-200 mt-1">Portal Komunikasi & Progress Report Santri Terpadu</p>
          <div className="mt-3 inline-flex items-center gap-1.5 bg-emerald-950/60 px-3 py-1 rounded-full text-[11px] text-amber-300 border border-emerald-800">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            Security by Design (RLS Protected)
          </div>
        </div>

        <div className="p-8">
          {error && (
            <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-xs flex items-center gap-2">
              <span className="font-bold">Error:</span> {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Email Pengguna
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  placeholder="nama@pesantren.id"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-900 hover:bg-emerald-950 text-white font-bold py-3 rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-sm"
            >
              <span>Masuk ke Portal</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-3 text-center">
              Atau Masuk Cepat Berdasarkan Role:
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleQuickLogin('wali', 'wali@pesantren.id')}
                className="flex items-center gap-2 p-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 rounded-xl text-xs font-bold transition border border-emerald-200"
              >
                <UserCheck className="w-4 h-4 text-emerald-700" />
                <span>Wali Santri</span>
              </button>
              <button
                onClick={() => handleQuickLogin('ustadz', 'ustadz@pesantren.id')}
                className="flex items-center gap-2 p-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 rounded-xl text-xs font-bold transition border border-emerald-200"
              >
                <UserCheck className="w-4 h-4 text-emerald-700" />
                <span>Ustadz / Guru</span>
              </button>
              <button
                onClick={() => handleQuickLogin('bendahara', 'bendahara@pesantren.id')}
                className="flex items-center gap-2 p-2.5 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-xl text-xs font-bold transition border border-amber-200"
              >
                <UserCheck className="w-4 h-4 text-amber-700" />
                <span>Bendahara</span>
              </button>
              <button
                onClick={() => handleQuickLogin('kesehatan', 'kesehatan@pesantren.id')}
                className="flex items-center gap-2 p-2.5 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-xl text-xs font-bold transition border border-amber-200"
              >
                <UserCheck className="w-4 h-4 text-amber-700" />
                <span>Petugas UKS</span>
              </button>
              <button
                onClick={() => handleQuickLogin('admin', 'admin@pesantren.id')}
                className="flex items-center gap-2 p-2.5 bg-blue-50 hover:bg-blue-100 text-blue-900 rounded-xl text-xs font-bold transition border border-blue-200"
              >
                <UserCheck className="w-4 h-4 text-blue-700" />
                <span>Admin Pondok</span>
              </button>
              <button
                onClick={() => handleQuickLogin('pimpinan', 'pimpinan@pesantren.id')}
                className="flex items-center gap-2 p-2.5 bg-rose-50 hover:bg-rose-100 text-rose-900 rounded-xl text-xs font-bold transition border border-rose-200"
              >
                <UserCheck className="w-4 h-4 text-rose-700" />
                <span>Pimpinan</span>
              </button>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 px-8 py-4 text-center border-t border-slate-100">
          <p className="text-[11px] text-slate-500">
            © 2026 Pondok Pesantren Darul Ulum Terpadu. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </div>
    </div>
  );
};
