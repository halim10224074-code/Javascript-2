
// TUGAS 1
function hitungNilaiAkhir(tugas, uts, uas) {
  return Math.round((tugas * 0.3 + uts * 0.3 + uas * 0.4) * 10) / 10;
}

// TUGAS 2
function tentukanGrade(nilai) {
  if (nilai >= 85) return 'A';
  if (nilai >= 70) return 'B';
  if (nilai >= 55) return 'C';
  if (nilai >= 40) return 'D';
  return 'E';
}

// TUGAS 3
function buatRekap(daftar) {
  return daftar.map((m) => {
    const nilaiAkhir = hitungNilaiAkhir(m.tugas, m.uts, m.uas);
    const grade = tentukanGrade(nilaiAkhir);

    return {
      ...m,
      nilaiAkhir,
      grade,
      lulus: nilaiAkhir >= 55
    };
  });
}

// TUGAS 4
function hitungRataRata(rekap) {
  if (rekap.length === 0) return 0;

  const total = rekap.reduce((jumlah, m) => jumlah + m.nilaiAkhir, 0);
  return Math.round((total / rekap.length) * 10) / 10;
}

// TUGAS 5
function cariTertinggi(rekap) {
  if (rekap.length === 0) return null;

  return rekap.reduce((tertinggi, m) =>
    m.nilaiAkhir > tertinggi.nilaiAkhir ? m : tertinggi
  );
}

// TUGAS 6
function hitungDistribusiGrade(rekap) {
  const distribusi = { A: 0, B: 0, C: 0, D: 0, E: 0 };

  for (const m of rekap) {
    distribusi[m.grade]++;
  }

  return distribusi;
}

// TUGAS 7
function cariMahasiswa(rekap, kataKunci) {
  const kunci = kataKunci.trim().toLowerCase();

  return rekap.filter((m) =>
    m.nama.toLowerCase().includes(kunci)
  );
}
