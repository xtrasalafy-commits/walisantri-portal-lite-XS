import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/Layout';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { AkademikPage } from './pages/AkademikPage';
import { TahfidzPage } from './pages/TahfidzPage';
import { KesehatanPage } from './pages/KesehatanPage';
import { KeuanganPage } from './pages/KeuanganPage';
import { DisiplinPage } from './pages/DisiplinPage';
import { PengumumanPage } from './pages/PengumumanPage';
import { TrakteerWidget } from './components/TrakteerWidget';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      
      <Route path="/" element={
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="akademik" element={<AkademikPage />} />
        <Route path="tahfidz" element={<TahfidzPage />} />
        <Route path="kesehatan" element={<KesehatanPage />} />
        <Route path="keuangan" element={<KeuanganPage />} />
        <Route path="disiplin" element={<DisiplinPage />} />
        <Route path="pengumuman" element={<PengumumanPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
        <TrakteerWidget />
      </BrowserRouter>
    </AuthProvider>
  );
}
