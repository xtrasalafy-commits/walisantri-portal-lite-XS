import { UserProfile, Santri, Wali, NilaiAkademik, SetoranHafalan, Kesehatan, Pembayaran, PelanggaranPrestasi, Pengumuman, Notifikasi, AuditLog } from '../types';

export const SEED_PROFILES: UserProfile[] = [
  { user_id: 'usr-admin', nama_lengkap: 'Ahmad Fauzi, S.Pd.I', role: 'admin', no_hp: '081234567890', pondok_id: 'PONDOK-01', is_active: true, email: 'admin@pesantren.id' },
  { user_id: 'usr-ustadz-1', nama_lengkap: 'Ustadz H. Abdullah, Lc.', role: 'ustadz', no_hp: '081345678901', pondok_id: 'PONDOK-01', is_active: true, email: 'ustadz@pesantren.id' },
  { user_id: 'usr-ustadz-2', nama_lengkap: 'Ustadzah Siti Aminah, M.Pd.', role: 'ustadz', no_hp: '081898765432', pondok_id: 'PONDOK-01', is_active: true, email: 'siti.aminah@pesantren.id' },
  { user_id: 'usr-kes', nama_lengkap: 'dr. Rahmat Hidayat', role: 'kesehatan', no_hp: '081298765433', pondok_id: 'PONDOK-01', is_active: true, email: 'kesehatan@pesantren.id' },
  { user_id: 'usr-bendahara', nama_lengkap: 'Hj. Fatimah Zahra, S.E.', role: 'bendahara', no_hp: '081567890123', pondok_id: 'PONDOK-01', is_active: true, email: 'bendahara@pesantren.id' },
  { user_id: 'usr-pimpinan', nama_lengkap: 'K.H. Dr. M. Ishomuddin, M.A.', role: 'pimpinan', no_hp: '081112223334', pondok_id: 'PONDOK-01', is_active: true, email: 'pimpinan@pesantren.id' },
  { user_id: 'usr-wali-1', nama_lengkap: 'Bapak Ir. H. Budi Santoso', role: 'wali', no_hp: '081223344556', pondok_id: 'PONDOK-01', is_active: true, email: 'wali@pesantren.id' },
  { user_id: 'usr-wali-2', nama_lengkap: 'Ibu Hj. Dewi Lestari', role: 'wali', no_hp: '081334455667', pondok_id: 'PONDOK-01', is_active: true, email: 'dewi.lestari@pesantren.id' },
  { user_id: 'usr-wali-3', nama_lengkap: 'Bapak H. Zainal Abidin', role: 'wali', no_hp: '081445566778', pondok_id: 'PONDOK-01', is_active: true, email: 'zainal@pesantren.id' },
];

export const SEED_WALI: Wali[] = [
  { id: 'wali-1', user_id: 'usr-wali-1', nama_lengkap: 'Bapak Ir. H. Budi Santoso', no_hp: '081223344556', alamat: 'Jl. Merdeka No. 45, Jakarta Selatan', hubungan: 'Ayah' },
  { id: 'wali-2', user_id: 'usr-wali-2', nama_lengkap: 'Ibu Hj. Dewi Lestari', no_hp: '081334455667', alamat: 'Jl. Pahlawan No. 12, Bandung', hubungan: 'Ibu' },
  { id: 'wali-3', user_id: 'usr-wali-3', nama_lengkap: 'Bapak H. Zainal Abidin', no_hp: '081445566778', alamat: 'Jl. Ahmad Yani No. 88, Surabaya', hubungan: 'Ayah' },
];

export const SEED_SANTRI: Santri[] = [
  { id: 'santri-1', nis: '202501001', nama_lengkap: 'Muhammad Al Fatih', jenis_kelamin: 'L', tanggal_lahir: '2010-05-14', kelas: 'VII-A (Takhosus)', kamar: 'Al-Ghazali 03', halaqah: 'Halaqah 1 (Syekh Ali)', wali_id: 'wali-1', status: 'Aktif' },
  { id: 'santri-2', nis: '202501002', nama_lengkap: 'Fatimah Az-Zahra', jenis_kelamin: 'P', tanggal_lahir: '2011-08-22', kelas: 'VII-B (Reguler)', kamar: 'Fatimah 05', halaqah: 'Halaqah 2 (Udz. Maryam)', wali_id: 'wali-2', status: 'Aktif' },
  { id: 'santri-3', nis: '202501003', nama_lengkap: 'Umar bin Khattab Santoso', jenis_kelamin: 'L', tanggal_lahir: '2009-12-03', kelas: 'VIII-A', kamar: 'Ibnu Sina 01', halaqah: 'Halaqah 1 (Syekh Ali)', wali_id: 'wali-1', status: 'Aktif' },
  { id: 'santri-4', nis: '202501004', nama_lengkap: 'Aisyah Humairah', jenis_kelamin: 'P', tanggal_lahir: '2010-02-19', kelas: 'VIII-B', kamar: 'Aisyah 02', halaqah: 'Halaqah 2 (Udz. Maryam)', wali_id: 'wali-3', status: 'Aktif' },
  { id: 'santri-5', nis: '202501005', nama_lengkap: 'Zubair bin Awwam', jenis_kelamin: 'L', tanggal_lahir: '2011-11-11', kelas: 'VII-A (Takhosus)', kamar: 'Al-Ghazali 04', halaqah: 'Halaqah 3 (Ust. Hamzah)', wali_id: 'wali-3', status: 'Aktif' },
  { id: 'santri-6', nis: '202501006', nama_lengkap: 'Khadijah Al-Kubra', jenis_kelamin: 'P', tanggal_lahir: '2010-07-30', kelas: 'IX-A', kamar: 'Khadijah 01', halaqah: 'Halaqah 4 (Udz. Aminah)', wali_id: 'wali-2', status: 'Aktif' },
  { id: 'santri-7', nis: '202501007', nama_lengkap: 'Thariq bin Ziyad', jenis_kelamin: 'L', tanggal_lahir: '2009-04-12', kelas: 'IX-B', kamar: 'Ibnu Khaldun 02', halaqah: 'Halaqah 3 (Ust. Hamzah)', wali_id: 'wali-2', status: 'Aktif' },
  { id: 'santri-8', nis: '202501008', nama_lengkap: 'Maryam binti Imran', jenis_kelamin: 'P', tanggal_lahir: '2011-09-05', kelas: 'VII-B (Reguler)', kamar: 'Fatimah 06', halaqah: 'Halaqah 4 (Udz. Aminah)', wali_id: 'wali-1', status: 'Aktif' },
  { id: 'santri-9', nis: '202501009', nama_lengkap: 'Ali bin Abi Thalib', jenis_kelamin: 'L', tanggal_lahir: '2010-01-25', kelas: 'VIII-A', kamar: 'Ibnu Sina 02', halaqah: 'Halaqah 1 (Syekh Ali)', wali_id: 'wali-3', status: 'Aktif' },
  { id: 'santri-10', nis: '202501010', nama_lengkap: 'Safiyyah binti Huyay', jenis_kelamin: 'P', tanggal_lahir: '2009-10-18', kelas: 'IX-A', kamar: 'Khadijah 03', halaqah: 'Halaqah 2 (Udz. Maryam)', wali_id: 'wali-2', status: 'Aktif' },
];

export const SEED_NILAI: NilaiAkademik[] = [
  { id: 'n-1', santri_id: 'santri-1', mata_pelajaran: 'Al-Qur an Hadits', nilai: 92, semester: '2025/2026 Ganjil', tanggal: '2026-01-15', keterangan: 'Sangat baik dalam pemahaman tajwid' },
  { id: 'n-2', santri_id: 'santri-1', mata_pelajaran: 'Fiqih Ibadah', nilai: 88, semester: '2025/2026 Ganjil', tanggal: '2026-01-15', keterangan: 'Aktif tanya jawab saat pelajaran' },
  { id: 'n-3', santri_id: 'santri-1', mata_pelajaran: 'Aqidah Akhlak', nilai: 90, semester: '2025/2026 Ganjil', tanggal: '2026-01-15', keterangan: 'Sopan dan disiplin' },
  { id: 'n-4', santri_id: 'santri-1', mata_pelajaran: 'Bahasa Arab', nilai: 85, semester: '2025/2026 Ganjil', tanggal: '2026-01-15', keterangan: 'Kosakata mufradat perlu ditingkatkan' },
  { id: 'n-5', santri_id: 'santri-1', mata_pelajaran: 'Matematika', nilai: 89, semester: '2025/2026 Ganjil', tanggal: '2026-01-15', keterangan: 'Logika berhitung sangat kuat' },
  
  { id: 'n-6', santri_id: 'santri-2', mata_pelajaran: 'Al-Qur an Hadits', nilai: 95, semester: '2025/2026 Ganjil', tanggal: '2026-01-15', keterangan: 'Mumtaz (Istimewa)' },
  { id: 'n-7', santri_id: 'santri-2', mata_pelajaran: 'Fiqih Ibadah', nilai: 90, semester: '2025/2026 Ganjil', tanggal: '2026-01-15', keterangan: 'Sangat teliti praktikum sholat' },
  { id: 'n-8', santri_id: 'santri-2', mata_pelajaran: 'Bahasa Inggris', nilai: 94, semester: '2025/2026 Ganjil', tanggal: '2026-01-15', keterangan: 'Fasih berbicara dan menulis' },

  { id: 'n-9', santri_id: 'santri-3', mata_pelajaran: 'Al-Qur an Hadits', nilai: 86, semester: '2025/2026 Ganjil', tanggal: '2026-01-15', keterangan: 'Baik' },
  { id: 'n-10', santri_id: 'santri-3', mata_pelajaran: 'Matematika', nilai: 91, semester: '2025/2026 Ganjil', tanggal: '2026-01-15', keterangan: 'Juara kelas olimpiade' },
];

export const SEED_HAFALAN: SetoranHafalan[] = [
  { id: 'haf-1', santri_id: 'santri-1', ustadz_id: 'usr-ustadz-1', tanggal: '2026-03-20', surah: 'Al-Baqarah', ayat_mulai: 1, ayat_selesai: 25, nilai_kelancaran: 'A', nilai_tajwid: 'A', nilai_makhraj: 'A', status: 'Selesai Juz', catatan: 'Setoran lancar tanpa ada kesalahan. Juz 1 Khatam!' },
  { id: 'haf-2', santri_id: 'santri-1', ustadz_id: 'usr-ustadz-1', tanggal: '2026-03-24', surah: 'Al-Baqarah', ayat_mulai: 26, ayat_selesai: 50, nilai_kelancaran: 'A', nilai_tajwid: 'B', nilai_makhraj: 'A', status: 'Lancar', catatan: 'Perhatikan ikhfa haqiqi di ayat 35' },
  { id: 'haf-3', santri_id: 'santri-1', ustadz_id: 'usr-ustadz-1', tanggal: '2026-03-28', surah: 'Al-Baqarah', ayat_mulai: 51, ayat_selesai: 75, nilai_kelancaran: 'B', nilai_tajwid: 'A', nilai_makhraj: 'A', status: 'Mengulang', catatan: 'Sempat terhenti di ayat 60, diulang besok' },
  
  { id: 'haf-4', santri_id: 'santri-2', ustadz_id: 'usr-ustadz-2', tanggal: '2026-03-25', surah: 'An-Naba', ayat_mulai: 1, ayat_selesai: 40, nilai_kelancaran: 'A', nilai_tajwid: 'A', nilai_makhraj: 'A', status: 'Selesai Juz', catatan: 'Suara merdu dan tartil sangat bagus' },
  { id: 'haf-5', santri_id: 'santri-2', ustadz_id: 'usr-ustadz-2', tanggal: '2026-03-27', surah: 'An-Nazi at', ayat_mulai: 1, ayat_selesai: 46, nilai_kelancaran: 'A', nilai_tajwid: 'A', nilai_makhraj: 'B', status: 'Lancar', catatan: 'Sangat rajin muroja ah' },
];

export const SEED_KESEHATAN: Kesehatan[] = [
  { id: 'kes-1', santri_id: 'santri-1', tanggal: '2026-03-10', jenis_kunjungan: 'Sakit Ringan', diagnosis: 'Masuk Angin & Kelelahan', obat: 'Vitamin C & Tolak Angin', keterangan: 'Istirahat di UKS selama 3 jam, kini sudah pulih.', petugas_id: 'usr-kes' },
  { id: 'kes-2', santri_id: 'santri-2', tanggal: '2026-02-14', jenis_kunjungan: 'Kontrol Rutin', diagnosis: 'Pemeriksaan Kesehatan Bulanan', obat: 'Vitamin A', keterangan: 'Tekanan darah normal 110/70, tinggi badan & berat badan ideal.', petugas_id: 'usr-kes' },
  { id: 'kes-3', santri_id: 'santri-3', tanggal: '2026-03-01', jenis_kunjungan: 'Rawat Inap UKS', diagnosis: 'Demam Berdarah Ringan', obat: 'Paracetamol & Infus NaCl', keterangan: 'Dirawat 2 hari di UKS, sekarang sudah kembali ke asrama.', petugas_id: 'usr-kes' },
];

export const SEED_PEMBAYARAN: Pembayaran[] = [
  { id: 'pay-1', santri_id: 'santri-1', tanggal_tagihan: '2026-03-01', jenis_tagihan: 'SPP Bulanan', nominal: 750000, status: 'Lunas', bukti_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=400', tanggal_bayar: '2026-03-03' },
  { id: 'pay-2', santri_id: 'santri-1', tanggal_tagihan: '2026-03-01', jenis_tagihan: 'Katering Pondok', nominal: 400000, status: 'Lunas', bukti_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=400', tanggal_bayar: '2026-03-03' },
  { id: 'pay-3', santri_id: 'santri-1', tanggal_tagihan: '2026-04-01', jenis_tagihan: 'SPP Bulanan', nominal: 750000, status: 'Belum Lunas' },

  { id: 'pay-4', santri_id: 'santri-2', tanggal_tagihan: '2026-03-01', jenis_tagihan: 'SPP Bulanan', nominal: 750000, status: 'Lunas', bukti_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=400', tanggal_bayar: '2026-03-02' },
  { id: 'pay-5', santri_id: 'santri-2', tanggal_tagihan: '2026-04-01', jenis_tagihan: 'SPP Bulanan', nominal: 750000, status: 'Menunggu Verifikasi', bukti_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=400', tanggal_bayar: '2026-04-02' },
];

export const SEED_PELANGGARAN_PRESTASI: PelanggaranPrestasi[] = [
  { id: 'pp-1', santri_id: 'santri-1', tanggal: '2026-02-10', jenis: 'prestasi', kategori: 'Juara 1 Musabaqah Hifdzil Qur an (MHQ) Antar Kelas', poin: 50, keterangan: 'Sangat membanggakan pondok pesantren' },
  { id: 'pp-2', santri_id: 'santri-1', tanggal: '2026-03-05', jenis: 'pelanggaran', kategori: 'Terlambat Hadir Sholat Subuh Berjamaah', poin: -5, keterangan: 'Ketiduran karena begadang muraja ah' },
  { id: 'pp-3', santri_id: 'santri-2', tanggal: '2026-03-12', jenis: 'prestasi', kategori: 'Teladan Kebersihan Asrama', poin: 25, keterangan: 'Kamar paling rapi di asrama Fatimah' },
];

export const SEED_PENGUMUMAN: Pengumuman[] = [
  { id: 'peng-1', judul: 'Libur Awal Ramadhan & Kepulangan Santri', isi: 'Kepada seluruh Wali Santri, libur awal Ramadhan dan jadwal kepulangan santri akan dimulai pada tanggal 10 April 2026 dan kembali ke pondok pada 25 April 2026.', tanggal: '2026-03-25', ditujukan_ke: 'wali', created_by: 'K.H. Dr. M. Ishomuddin, M.A.' },
  { id: 'peng-2', judul: 'Jadwal Ujian Akhir Semester (UAS) Ganjil', isi: 'Ujian Akhir Semester akan dilaksanakan mulai 15 Mei 2026. Mohon bimbingan dan doa dari wali santri sekalian.', tanggal: '2026-03-20', ditujukan_ke: 'semua', created_by: 'Ahmad Fauzi, S.Pd.I' },
  { id: 'peng-3', judul: 'Pembagian Rapor & Haflah Akhirussanah', isi: 'Undangan kepada seluruh wali santri untuk menghadiri acara Haflah Akhirussanah dan penyerahan rapor pada 30 Juni 2026.', tanggal: '2026-03-15', ditujukan_ke: 'wali', created_by: 'Ahmad Fauzi, S.Pd.I' },
];

export const SEED_NOTIFIKASI: Notifikasi[] = [
  { id: 'notif-1', user_id: 'usr-wali-1', santri_id: 'santri-1', judul: 'Setoran Hafalan Baru', pesan: 'Muhammad Al Fatih telah menyelesaikan setoran Juz 1 dengan predikat Mumtaz.', tipe: 'success', dibaca: false, created_at: '2026-03-20 09:30:00' },
  { id: 'notif-2', user_id: 'usr-wali-1', santri_id: 'santri-1', judul: 'Tagihan SPP Baru', pesan: 'Tagihan SPP Bulanan April 2026 sebesar Rp 750.000 telah diterbitkan.', tipe: 'warning', dibaca: false, created_at: '2026-04-01 08:00:00' },
  { id: 'notif-3', user_id: 'usr-wali-2', santri_id: 'santri-2', judul: 'Pembayaran Diverifikasi', pesan: 'Pembayaran SPP Maret 2026 telah diverifikasi oleh Bendahara.', tipe: 'success', dibaca: true, created_at: '2026-03-02 11:15:00' },
];

export const SEED_AUDIT_LOG: AuditLog[] = [
  { id: 'log-1', user_id: 'usr-ustadz-1', aksi: 'INSERT', tabel: 'setoran_hafalan', record_id: 'haf-1', deskripsi: 'Menambahkan setoran hafalan surah Al-Baqarah santri Muhammad Al Fatih', timestamp: '2026-03-20 09:15:00' },
  { id: 'log-2', user_id: 'usr-bendahara', aksi: 'UPDATE', tabel: 'pembayaran', record_id: 'pay-1', deskripsi: 'Memverifikasi pembayaran SPP santri Muhammad Al Fatih', timestamp: '2026-03-03 14:20:00' },
];
