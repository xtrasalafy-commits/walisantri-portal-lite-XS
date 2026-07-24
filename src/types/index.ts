export type Role = 'admin' | 'ustadz' | 'kesehatan' | 'bendahara' | 'wali' | 'pimpinan';

export interface UserProfile {
  user_id: string;
  nama_lengkap: string;
  role: Role;
  no_hp: string;
  pondok_id: string;
  is_active: boolean;
  email: string;
}

export interface Santri {
  id: string;
  nis: string;
  nama_lengkap: string;
  jenis_kelamin: 'L' | 'P';
  tanggal_lahir: string;
  kelas: string;
  kamar: string;
  halaqah: string;
  wali_id: string; // references wali.id or profiles.user_id
  status: 'Aktif' | 'Cuti' | 'Lulus' | 'Keluar';
  foto_url?: string;
}

export interface Wali {
  id: string;
  user_id: string;
  nama_lengkap: string;
  no_hp: string;
  alamat: string;
  hubungan: 'Ayah' | 'Ibu' | 'Wali' | 'Saudara Kandung';
}

export interface NilaiAkademik {
  id: string;
  santri_id: string;
  mata_pelajaran: string;
  nilai: number;
  semester: string; // e.g. "2025/2026 Ganjil"
  tanggal: string;
  keterangan: string;
}

export interface SetoranHafalan {
  id: string;
  santri_id: string;
  ustadz_id: string;
  tanggal: string;
  surah: string;
  ayat_mulai: number;
  ayat_selesai: number;
  nilai_kelancaran: 'A' | 'B' | 'C' | 'D';
  nilai_tajwid: 'A' | 'B' | 'C' | 'D';
  nilai_makhraj: 'A' | 'B' | 'C' | 'D';
  status: 'Lancar' | 'Mengulang' | 'Selesai Juz';
  catatan: string;
}

export interface Kesehatan {
  id: string;
  santri_id: string;
  tanggal: string;
  jenis_kunjungan: 'Sakit Ringan' | 'Rawat Inap UKS' | 'Kontrol Rutin' | 'Darurat';
  diagnosis: string;
  obat: string;
  keterangan: string;
  petugas_id: string;
}

export interface Pembayaran {
  id: string;
  santri_id: string;
  tanggal_tagihan: string;
  jenis_tagihan: 'SPP Bulanan' | 'Uang Gedung' | 'Daftar Ulang' | 'Kitab & Asrama' | 'Katering Pondok';
  nominal: number;
  status: 'Lunas' | 'Belum Lunas' | 'Menunggu Verifikasi';
  bukti_url?: string;
  tanggal_bayar?: string;
}

export interface PelanggaranPrestasi {
  id: string;
  santri_id: string;
  tanggal: string;
  jenis: 'pelanggaran' | 'prestasi';
  kategori: string; // e.g. "Terlambat Sholat Berjamaah", "Juara 1 Lomba Tahfidz"
  poin: number; // positive for prestasi (or negative for pelanggaran)
  keterangan: string;
}

export interface Pengumuman {
  id: string;
  judul: string;
  isi: string;
  tanggal: string;
  ditujukan_ke: 'semua' | 'wali' | 'santri_tertentu';
  created_by: string;
}

export interface Notifikasi {
  id: string;
  user_id: string;
  santri_id?: string;
  judul: string;
  pesan: string;
  tipe: 'info' | 'warning' | 'success' | 'danger';
  dibaca: boolean;
  created_at: string;
}

export interface AuditLog {
  id: string;
  user_id: string;
  aksi: string;
  tabel: string;
  record_id: string;
  deskripsi: string;
  timestamp: string;
}
