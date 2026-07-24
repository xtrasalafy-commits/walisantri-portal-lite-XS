import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { Santri, NilaiAkademik, SetoranHafalan, Kesehatan, Pembayaran, PelanggaranPrestasi } from '../types';

export const generateRaporPDF = (
  santri: Santri,
  nilaiList: NilaiAkademik[],
  hafalanList: SetoranHafalan[],
  kesehatanList: Kesehatan[],
  pembayaranList: Pembayaran[],
  ppList: PelanggaranPrestasi[]
) => {
  const doc = new jsPDF() as any;
  const primaryColor = [22, 101, 52]; // #166534 Islamic Green
  const goldColor = [202, 156, 59]; // #CA9C3B Gold

  // Header Banner
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(0, 0, 210, 35, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('PONDOK PESANTREN DARUL ULUM TERPADU', 105, 12, { align: 'center' });
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('PORTAL WALI SANTRI - LAPORAN PERKEMBANGAN TERPADU', 105, 20, { align: 'center' });
  doc.text(`Dicetak pada: ${new Date().toLocaleDateString('id-ID', { dateStyle: 'full' })}`, 105, 27, { align: 'center' });

  // Santri Bio Box
  doc.setFillColor(245, 247, 250);
  doc.setDrawColor(200, 200, 200);
  doc.roundedRect(14, 42, 182, 32, 3, 3, 'FD');

  doc.setTextColor(40, 40, 40);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(`Nama Santri : ${santri.nama_lengkap}`, 18, 50);
  doc.text(`NIS : ${santri.nis}`, 120, 50);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Kelas : ${santri.kelas} | Kamar: ${santri.kamar}`, 18, 58);
  doc.text(`Halaqah : ${santri.halaqah}`, 120, 58);
  doc.text(`Status : ${santri.status}`, 18, 66);

  let currentY = 80;

  // 1. Akademik Section
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('1. NILAI AKADEMIK & MATA PELAJARAN', 14, currentY);
  currentY += 4;

  const santriNilai = nilaiList.filter(n => n.santri_id === santri.id);
  const nilaiRows = santriNilai.length > 0 
    ? santriNilai.map((n, idx) => [idx + 1, n.mata_pelajaran, n.semester, n.nilai, n.keterangan])
    : [[1, 'Belum ada data nilai', '-', '-', '-']];

  doc.autoTable({
    startY: currentY,
    head: [['No', 'Mata Pelajaran', 'Semester', 'Nilai', 'Keterangan']],
    body: nilaiRows,
    theme: 'grid',
    headStyles: { fillColor: primaryColor, textColor: [255, 255, 255], fontStyle: 'bold' },
    styles: { fontSize: 9, cellPadding: 3 },
  });

  currentY = doc.lastAutoTable.finalY + 10;

  // 2. Tahfidz Section
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('2. PERKEMBANGAN TAHFIDZ & HAFALAN AL-QURAN', 14, currentY);
  currentY += 4;

  const santriHafalan = hafalanList.filter(h => h.santri_id === santri.id);
  const hafalanRows = santriHafalan.length > 0
    ? santriHafalan.map((h, idx) => [idx + 1, h.tanggal, `${h.surah} (Ayat ${h.ayat_mulai}-${h.ayat_selesai})`, h.status, `L:${h.nilai_kelancaran} T:${h.nilai_tajwid} M:${h.nilai_makhraj}`, h.catatan])
    : [[1, '-', 'Belum ada setoran hafalan', '-', '-', '-']];

  doc.autoTable({
    startY: currentY,
    head: [['No', 'Tanggal', 'Surah / Ayat', 'Status', 'Predikat', 'Catatan Ustadz']],
    body: hafalanRows,
    theme: 'grid',
    headStyles: { fillColor: goldColor, textColor: [255, 255, 255], fontStyle: 'bold' },
    styles: { fontSize: 9, cellPadding: 3 },
  });

  currentY = doc.lastAutoTable.finalY + 10;

  // Check page overflow
  if (currentY > 240) {
    doc.addPage();
    currentY = 20;
  }

  // 3. Kesehatan Section
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('3. RIWAYAT KESEHATAN & KUNJUNGAN UKS', 14, currentY);
  currentY += 4;

  const santriKes = kesehatanList.filter(k => k.santri_id === santri.id);
  const kesRows = santriKes.length > 0
    ? santriKes.map((k, idx) => [idx + 1, k.tanggal, k.jenis_kunjungan, k.diagnosis, k.obat, k.keterangan])
    : [[1, '-', 'Sehat (Tidak ada catatan sakit)', '-', '-', '-']];

  doc.autoTable({
    startY: currentY,
    head: [['No', 'Tanggal', 'Jenis', 'Diagnosis', 'Obat', 'Keterangan']],
    body: kesRows,
    theme: 'grid',
    headStyles: { fillColor: primaryColor, textColor: [255, 255, 255], fontStyle: 'bold' },
    styles: { fontSize: 9, cellPadding: 3 },
  });

  currentY = doc.lastAutoTable.finalY + 10;

  if (currentY > 240) {
    doc.addPage();
    currentY = 20;
  }

  // 4. Keuangan Section
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('4. KEUANGAN & PEMBAYARAN', 14, currentY);
  currentY += 4;

  const santriPay = pembayaranList.filter(p => p.santri_id === santri.id);
  const payRows = santriPay.length > 0
    ? santriPay.map((p, idx) => [idx + 1, p.tanggal_tagihan, p.jenis_tagihan, `Rp ${p.nominal.toLocaleString('id-ID')}`, p.status, p.tanggal_bayar || '-'])
    : [[1, '-', '-', 'Rp 0', 'Lunas', '-']];

  doc.autoTable({
    startY: currentY,
    head: [['No', 'Tanggal Tagihan', 'Jenis Tagihan', 'Nominal', 'Status', 'Tanggal Bayar']],
    body: payRows,
    theme: 'grid',
    headStyles: { fillColor: goldColor, textColor: [255, 255, 255], fontStyle: 'bold' },
    styles: { fontSize: 9, cellPadding: 3 },
  });

  currentY = doc.lastAutoTable.finalY + 10;

  if (currentY > 240) {
    doc.addPage();
    currentY = 20;
  }

  // 5. Kedisiplinan & Prestasi
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('5. KEDISIPLINAN & PRESTASI', 14, currentY);
  currentY += 4;

  const santriPP = ppList.filter(p => p.santri_id === santri.id);
  const ppRows = santriPP.length > 0
    ? santriPP.map((p, idx) => [idx + 1, p.tanggal, p.jenis.toUpperCase(), p.kategori, p.poin, p.keterangan])
    : [[1, '-', 'Prestasi', 'Belum ada catatan khusus', 0, '-']];

  doc.autoTable({
    startY: currentY,
    head: [['No', 'Tanggal', 'Jenis', 'Kategori', 'Poin', 'Keterangan']],
    body: ppRows,
    theme: 'grid',
    headStyles: { fillColor: primaryColor, textColor: [255, 255, 255], fontStyle: 'bold' },
    styles: { fontSize: 9, cellPadding: 3 },
  });

  // Footer signature
  currentY = doc.lastAutoTable.finalY + 20;
  if (currentY > 260) {
    doc.addPage();
    currentY = 30;
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text('Mengetahui,', 150, currentY, { align: 'center' });
  doc.text('Kepala Pondok Pesantren', 150, currentY + 6, { align: 'center' });
  doc.text('K.H. Dr. M. Ishomuddin, M.A.', 150, currentY + 30, { align: 'center' });

  doc.save(`Rapor_Digital_${santri.nama_lengkap.replace(/\s+/g, '_')}_${santri.nis}.pdf`);
};
