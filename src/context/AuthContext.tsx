import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, Role, Santri } from '../types';
import { db } from '../services/db';

interface AuthContextType {
  currentUser: UserProfile | null;
  currentWaliSantriList: Santri[];
  activeSantri: Santri | null;
  setActiveSantri: (santri: Santri | null) => void;
  login: (email: string, role?: Role) => boolean;
  logout: () => void;
  switchRole: (role: Role) => void;
  resetDemoData: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('walisantri_current_user');
    if (saved) {
      try { return JSON.parse(saved); } catch { /* ignore */ }
    }
    // Default to Wali role (Bapak Budi Santoso, parent of Muhammad Al Fatih & Umar)
    const profiles = db.getProfiles();
    return profiles.find(p => p.role === 'wali') || profiles[0];
  });

  const [activeSantri, setActiveSantri] = useState<Santri | null>(null);

  // Get children associated with current user if role is wali
  const currentWaliSantriList = React.useMemo(() => {
    if (!currentUser) return [];
    const santriList = db.getSantri();
    if (currentUser.role === 'wali') {
      const waliRecord = db.getWali().find(w => w.user_id === currentUser.user_id);
      if (waliRecord) {
        return santriList.filter(s => s.wali_id === waliRecord.id);
      }
      // fallback for demo wali-1
      if (currentUser.email === 'wali@pesantren.id') {
        return santriList.filter(s => s.wali_id === 'wali-1');
      }
      if (currentUser.email === 'dewi.lestari@pesantren.id') {
        return santriList.filter(s => s.wali_id === 'wali-2');
      }
      if (currentUser.email === 'zainal@pesantren.id') {
        return santriList.filter(s => s.wali_id === 'wali-3');
      }
    }
    // For admin, ustadz, kesehatan, bendahara, pimpinan, they can view all santri or select one
    return santriList;
  }, [currentUser]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('walisantri_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('walisantri_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    if (currentWaliSantriList.length > 0 && (!activeSantri || !currentWaliSantriList.some(s => s.id === activeSantri.id))) {
      setActiveSantri(currentWaliSantriList[0]);
    } else if (currentWaliSantriList.length === 0) {
      setActiveSantri(null);
    }
  }, [currentWaliSantriList, activeSantri]);

  const login = (email: string, targetRole?: Role): boolean => {
    const profiles = db.getProfiles();
    let found = profiles.find(p => p.email.toLowerCase() === email.toLowerCase());
    if (!found && targetRole) {
      found = profiles.find(p => p.role === targetRole);
    }
    if (found) {
      setCurrentUser(found);
      db.logAction(found.user_id, 'LOGIN', 'profiles', found.user_id, `User ${found.nama_lengkap} (${found.role}) login ke sistem.`);
      return true;
    }
    return false;
  };

  const logout = () => {
    if (currentUser) {
      db.logAction(currentUser.user_id, 'LOGOUT', 'profiles', currentUser.user_id, `User ${currentUser.nama_lengkap} logout dari sistem.`);
    }
    setCurrentUser(null);
    localStorage.removeItem('walisantri_current_user');
  };

  const switchRole = (role: Role) => {
    const profiles = db.getProfiles();
    const found = profiles.find(p => p.role === role);
    if (found) {
      setCurrentUser(found);
    }
  };

  const resetDemoData = () => {
    db.resetAll();
    const profiles = db.getProfiles();
    const waliUser = profiles.find(p => p.role === 'wali') || profiles[0];
    setCurrentUser(waliUser);
    window.location.reload();
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      currentWaliSantriList,
      activeSantri,
      setActiveSantri,
      login,
      logout,
      switchRole,
      resetDemoData
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
