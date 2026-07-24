import { 
  UserProfile, Santri, Wali, NilaiAkademik, SetoranHafalan, Kesehatan, Pembayaran, 
  PelanggaranPrestasi, Pengumuman, Notifikasi, AuditLog 
} from '../types';
import { 
  SEED_PROFILES, SEED_WALI, SEED_SANTRI, SEED_NILAI, SEED_HAFALAN, 
  SEED_KESEHATAN, SEED_PEMBAYARAN, SEED_PELANGGARAN_PRESTASI, 
  SEED_PENGUMUMAN, SEED_NOTIFIKASI, SEED_AUDIT_LOG 
} from '../data/seedData';

// Storage Helper
const getStorage = <T>(key: string, initial: T): T => {
  const data = localStorage.getItem(`walisantri_${key}`);
  if (!data) {
    localStorage.setItem(`walisantri_${key}`, JSON.stringify(initial));
    return initial;
  }
  try {
    return JSON.parse(data);
  } catch {
    return initial;
  }
};

const setStorage = <T>(key: string, val: T): void => {
  localStorage.setItem(`walisantri_${key}`, JSON.stringify(val));
};

export const db = {
  getProfiles: (): UserProfile[] => getStorage('profiles', SEED_PROFILES),
  saveProfiles: (items: UserProfile[]) => setStorage('profiles', items),

  getSantri: (): Santri[] => getStorage('santri', SEED_SANTRI),
  saveSantri: (items: Santri[]) => setStorage('santri', items),

  getWali: (): Wali[] => getStorage('wali', SEED_WALI),
  saveWali: (items: Wali[]) => setStorage('wali', items),

  getNilai: (): NilaiAkademik[] => getStorage('nilai', SEED_NILAI),
  saveNilai: (items: NilaiAkademik[]) => setStorage('nilai', items),

  getHafalan: (): SetoranHafalan[] => getStorage('hafalan', SEED_HAFALAN),
  saveHafalan: (items: SetoranHafalan[]) => setStorage('hafalan', items),

  getKesehatan: (): Kesehatan[] => getStorage('kesehatan', SEED_KESEHATAN),
  saveKesehatan: (items: Kesehatan[]) => setStorage('kesehatan', items),

  getPembayaran: (): Pembayaran[] => getStorage('pembayaran', SEED_PEMBAYARAN),
  savePembayaran: (items: Pembayaran[]) => setStorage('pembayaran', items),

  getPelanggaranPrestasi: (): PelanggaranPrestasi[] => getStorage('pelanggaran_prestasi', SEED_PELANGGARAN_PRESTASI),
  savePelanggaranPrestasi: (items: PelanggaranPrestasi[]) => setStorage('pelanggaran_prestasi', items),

  getPengumuman: (): Pengumuman[] => getStorage('pengumuman', SEED_PENGUMUMAN),
  savePengumuman: (items: Pengumuman[]) => setStorage('pengumuman', items),

  getNotifikasi: (): Notifikasi[] => getStorage('notifikasi', SEED_NOTIFIKASI),
  saveNotifikasi: (items: Notifikasi[]) => setStorage('notifikasi', items),

  getAuditLog: (): AuditLog[] => getStorage('audit_log', SEED_AUDIT_LOG),
  saveAuditLog: (items: AuditLog[]) => setStorage('audit_log', items),

  // Add audit helper
  logAction: (userId: string, aksi: string, tabel: string, recordId: string, deskripsi: string) => {
    const logs = db.getAuditLog();
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      user_id: userId,
      aksi,
      tabel,
      record_id: recordId,
      deskripsi,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    db.saveAuditLog([newLog, ...logs]);
  },

  // Reset demo data
  resetAll: () => {
    localStorage.clear();
    localStorage.setItem('walisantri_profiles', JSON.stringify(SEED_PROFILES));
    localStorage.setItem('walisantri_santri', JSON.stringify(SEED_SANTRI));
    localStorage.setItem('walisantri_wali', JSON.stringify(SEED_WALI));
    localStorage.setItem('walisantri_nilai', JSON.stringify(SEED_NILAI));
    localStorage.setItem('walisantri_hafalan', JSON.stringify(SEED_HAFALAN));
    localStorage.setItem('walisantri_kesehatan', JSON.stringify(SEED_KESEHATAN));
    localStorage.setItem('walisantri_pembayaran', JSON.stringify(SEED_PEMBAYARAN));
    localStorage.setItem('walisantri_pelanggaran_prestasi', JSON.stringify(SEED_PELANGGARAN_PRESTASI));
    localStorage.setItem('walisantri_pengumuman', JSON.stringify(SEED_PENGUMUMAN));
    localStorage.setItem('walisantri_notifikasi', JSON.stringify(SEED_NOTIFIKASI));
    localStorage.setItem('walisantri_audit_log', JSON.stringify(SEED_AUDIT_LOG));
  }
};
