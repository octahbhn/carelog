import bcrypt from 'bcrypt';
import { pool } from '../src/db/pool.js';

const DEMO_PASSWORD = 'KaderMade2026!';

// Daftar 30 warga fiktif RW 03 Kelurahan Made, Surabaya (NIK rekaan diawali 3578)
// Properti belumHadirBulanIni = true menandakan warga sengaja disisakan belum diperiksa bulan berjalan
const WARGA_FIKTIF = [
  // === BAYI / BALITA (8 warga: 6 sudah periksa bulan ini, 2 belum) ===
  {
    nik: '3578031205230001',
    nama: 'Arka Pratama Putra',
    jenis_kelamin: 'L',
    tanggal_lahir: '2023-05-12',
    kategori: 'bayi_balita',
    alamat: 'Jl. Made Barat Gg. 1 No. 4',
    rt: 1,
    rw: 3,
    nama_wali: 'Siti Aminah',
    belumHadirBulanIni: false,
  },
  {
    nik: '3578034808240002',
    nama: 'Nayla Azzahra',
    jenis_kelamin: 'P',
    tanggal_lahir: '2024-08-08',
    kategori: 'bayi_balita',
    alamat: 'Jl. Made Barat Gg. 2 No. 11',
    rt: 2,
    rw: 3,
    nama_wali: 'Dewi Lestari',
    belumHadirBulanIni: false,
  },
  {
    nik: '3578031502220003',
    nama: 'Rafandra Alfarizi',
    jenis_kelamin: 'L',
    tanggal_lahir: '2022-02-15',
    kategori: 'bayi_balita',
    alamat: 'Jl. Made Tengah No. 19',
    rt: 3,
    rw: 3,
    nama_wali: 'Rina Wati',
    belumHadirBulanIni: false,
  },
  {
    nik: '3578035411240004',
    nama: 'Keisha Maharani',
    jenis_kelamin: 'P',
    tanggal_lahir: '2024-11-14',
    kategori: 'bayi_balita',
    alamat: 'Jl. Made Timur No. 7',
    rt: 4,
    rw: 3,
    nama_wali: 'Nurul Hidayah',
    belumHadirBulanIni: false,
  },
  {
    nik: '3578032007230005',
    nama: 'Gibran Mahendra',
    jenis_kelamin: 'L',
    tanggal_lahir: '2023-07-20',
    kategori: 'bayi_balita',
    alamat: 'Jl. Made Selatan Gg. 3 No. 2',
    rt: 5,
    rw: 3,
    nama_wali: 'Yuni Kartika',
    belumHadirBulanIni: false,
  },
  {
    nik: '3578036301250006',
    nama: 'Zivanna Ramadhani',
    jenis_kelamin: 'P',
    tanggal_lahir: '2025-01-23',
    kategori: 'bayi_balita',
    alamat: 'Jl. Made Indah No. 12',
    rt: 6,
    rw: 3,
    nama_wali: 'Mega Puspita',
    belumHadirBulanIni: false,
  },
  {
    nik: '3578030909220007',
    nama: 'Fathan Alghifari',
    jenis_kelamin: 'L',
    tanggal_lahir: '2022-09-09',
    kategori: 'bayi_balita',
    alamat: 'Jl. Made Barat Gg. 1 No. 15',
    rt: 1,
    rw: 3,
    nama_wali: 'Fitri Handayani',
    belumHadirBulanIni: true,
  },
  {
    nik: '3578035104240008',
    nama: 'Aulia Putri Rahma',
    jenis_kelamin: 'P',
    tanggal_lahir: '2024-04-11',
    kategori: 'bayi_balita',
    alamat: 'Jl. Made Tengah No. 25',
    rt: 3,
    rw: 3,
    nama_wali: 'Indah Permata',
    belumHadirBulanIni: true,
  },

  // === REMAJA (6 warga: 4 sudah periksa bulan ini, 2 belum) ===
  {
    nik: '3578031403120009',
    nama: 'Dimas Aditya Saputra',
    jenis_kelamin: 'L',
    tanggal_lahir: '2012-03-14',
    kategori: 'remaja',
    alamat: 'Jl. Made Barat Gg. 2 No. 5',
    rt: 2,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: false,
  },
  {
    nik: '3578034506110010',
    nama: 'Nabila Putri Kusuma',
    jenis_kelamin: 'P',
    tanggal_lahir: '2011-06-05',
    kategori: 'remaja',
    alamat: 'Jl. Made Timur No. 18',
    rt: 4,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: false,
  },
  {
    nik: '3578032210100011',
    nama: 'Bagas Kurniawan',
    jenis_kelamin: 'L',
    tanggal_lahir: '2010-10-22',
    kategori: 'remaja',
    alamat: 'Jl. Made Selatan Gg. 1 No. 9',
    rt: 5,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: false,
  },
  {
    nik: '3578035808130012',
    nama: 'Citra Ayu Lestari',
    jenis_kelamin: 'P',
    tanggal_lahir: '2013-08-18',
    kategori: 'remaja',
    alamat: 'Jl. Made Indah No. 3',
    rt: 6,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: false,
  },
  {
    nik: '3578030312090013',
    nama: 'Rizky Ramadhan',
    jenis_kelamin: 'L',
    tanggal_lahir: '2009-12-03',
    kategori: 'remaja',
    alamat: 'Jl. Made Barat Gg. 3 No. 14',
    rt: 1,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: true,
  },
  {
    nik: '3578036101140014',
    nama: 'Salma Khairunnisa',
    jenis_kelamin: 'P',
    tanggal_lahir: '2014-01-21',
    kategori: 'remaja',
    alamat: 'Jl. Made Tengah No. 8',
    rt: 3,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: true,
  },

  // === USIA PRODUKTIF (8 warga: 6 sudah periksa bulan ini, 2 belum) ===
  {
    nik: '3578031204880015',
    nama: 'Dwi Prasetyo',
    jenis_kelamin: 'L',
    tanggal_lahir: '1988-04-12',
    kategori: 'usia_produktif',
    alamat: 'Jl. Made Barat Gg. 1 No. 20',
    rt: 1,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: false,
    // Kasus demo riwayat: penurunan berat badan drastis > 4 kg bulan ini
    kasusPerubahanBesar: true,
  },
  {
    nik: '3578034907920016',
    nama: 'Ratna Sari Dewi',
    jenis_kelamin: 'P',
    tanggal_lahir: '1992-07-09',
    kategori: 'usia_produktif',
    alamat: 'Jl. Made Barat Gg. 2 No. 16',
    rt: 2,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: false,
  },
  {
    nik: '3578031811850017',
    nama: 'Agus Setiawan',
    jenis_kelamin: 'L',
    tanggal_lahir: '1985-11-18',
    kategori: 'usia_produktif',
    alamat: 'Jl. Made Tengah No. 12',
    rt: 3,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: false,
  },
  {
    nik: '3578035505950018',
    nama: 'Wulan Dariani',
    jenis_kelamin: 'P',
    tanggal_lahir: '1995-05-15',
    kategori: 'usia_produktif',
    alamat: 'Jl. Made Timur No. 22',
    rt: 4,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: false,
  },
  {
    nik: '3578030402810019',
    nama: 'Bambang Hermanto',
    jenis_kelamin: 'L',
    tanggal_lahir: '1981-02-04',
    kategori: 'usia_produktif',
    alamat: 'Jl. Made Selatan Gg. 2 No. 6',
    rt: 5,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: false,
  },
  {
    nik: '3578036609900020',
    nama: 'Lina Marlina',
    jenis_kelamin: 'P',
    tanggal_lahir: '1990-09-26',
    kategori: 'usia_produktif',
    alamat: 'Jl. Made Indah No. 19',
    rt: 6,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: false,
  },
  {
    nik: '3578032706840021',
    nama: 'Hendra Kusuma',
    jenis_kelamin: 'L',
    tanggal_lahir: '1984-06-27',
    kategori: 'usia_produktif',
    alamat: 'Jl. Made Tengah No. 31',
    rt: 3,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: true,
  },
  {
    nik: '3578034212960022',
    nama: 'Eka Putriani',
    jenis_kelamin: 'P',
    tanggal_lahir: '1996-12-02',
    kategori: 'usia_produktif',
    alamat: 'Jl. Made Timur No. 4',
    rt: 4,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: true,
  },

  // === LANSIA (8 warga: 5 sudah periksa bulan ini, 3 belum) ===
  {
    nik: '3578031003580023',
    nama: 'Harjo Suwito',
    jenis_kelamin: 'L',
    tanggal_lahir: '1958-03-10',
    kategori: 'lansia',
    alamat: 'Jl. Made Barat Gg. 1 No. 2',
    rt: 1,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: false,
  },
  {
    nik: '3578035208600024',
    nama: 'Sumiyati',
    jenis_kelamin: 'P',
    tanggal_lahir: '1960-08-12',
    kategori: 'lansia',
    alamat: 'Jl. Made Barat Gg. 2 No. 8',
    rt: 2,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: false,
  },
  {
    nik: '3578030505550025',
    nama: 'Slamet Riyadi',
    jenis_kelamin: 'L',
    tanggal_lahir: '1955-05-05',
    kategori: 'lansia',
    alamat: 'Jl. Made Tengah No. 14',
    rt: 3,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: false,
  },
  {
    nik: '3578036411620026',
    nama: 'Ngatinem',
    jenis_kelamin: 'P',
    tanggal_lahir: '1962-11-24',
    kategori: 'lansia',
    alamat: 'Jl. Made Timur No. 15',
    rt: 4,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: false,
  },
  {
    nik: '3578031901590027',
    nama: 'Soekarno Hadi',
    jenis_kelamin: 'L',
    tanggal_lahir: '1959-01-19',
    kategori: 'lansia',
    alamat: 'Jl. Made Selatan Gg. 1 No. 1',
    rt: 5,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: false,
  },
  {
    nik: '3578034704640028',
    nama: 'Kartini',
    jenis_kelamin: 'P',
    tanggal_lahir: '1964-04-07',
    kategori: 'lansia',
    alamat: 'Jl. Made Indah No. 27',
    rt: 6,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: true,
  },
  {
    nik: '3578032309560029',
    nama: 'Supardi',
    jenis_kelamin: 'L',
    tanggal_lahir: '1956-09-23',
    kategori: 'lansia',
    alamat: 'Jl. Made Barat Gg. 3 No. 9',
    rt: 1,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: true,
  },
  {
    nik: '3578036806630030',
    nama: 'Mulyani',
    jenis_kelamin: 'P',
    tanggal_lahir: '1963-06-28',
    kategori: 'lansia',
    alamat: 'Jl. Made Tengah No. 3',
    rt: 3,
    rw: 3,
    nama_wali: null,
    belumHadirBulanIni: true,
  },
];

/**
 * Menghitung periode bulan & tahun untuk N bulan ke belakang dari bulan berjalan.
 */
function getPeriodOffset(baseDate, monthsAgo) {
  const d = new Date(baseDate.getFullYear(), baseDate.getMonth() - monthsAgo, 10);
  return {
    bulan: d.getMonth() + 1,
    tahun: d.getFullYear(),
    tanggal: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-10`,
  };
}

/**
 * Membuat nilai pengukuran realistis sesuai kategori warga (field kategori lain tetap null).
 */
function buildMeasurement(warga, idx, monthsAgo) {
  // Progres waktu dari paling lama (monthsAgo=5) ke terbaru (monthsAgo=0)
  const step = 5 - monthsAgo;

  if (warga.kategori === 'bayi_balita') {
    const baseBb = 9.2 + (idx % 4) * 1.1;
    const baseTb = 74.0 + (idx % 4) * 5.0;
    const imunisasi = monthsAgo === 2 || monthsAgo === 0;
    return {
      bb: Number((baseBb + step * 0.25).toFixed(2)),
      tb: Number((baseTb + step * 0.7).toFixed(1)),
      lingkar_kepala: Number((44.5 + (idx % 3) * 0.8 + step * 0.1).toFixed(1)),
      lila: Number((14.2 + (idx % 3) * 0.5 + step * 0.1).toFixed(1)),
      lingkar_pinggang: null,
      sistolik: null,
      diastolik: null,
      imunisasi_diberikan: imunisasi,
      jenis_imunisasi: imunisasi ? (monthsAgo === 0 ? 'Polio / DPT Lanjutan' : 'Campak Rubella') : null,
      catatan: imunisasi ? 'Anak aktif dan mau makan' : null,
    };
  }

  if (warga.kategori === 'remaja') {
    const baseBb = 42.0 + (idx % 4) * 4.5;
    const baseTb = 148.0 + (idx % 4) * 4.0;
    return {
      bb: Number((baseBb + step * 0.3).toFixed(2)),
      tb: Number((baseTb + step * 0.4).toFixed(1)),
      lingkar_kepala: null,
      lila: Number((22.5 + (idx % 3) * 1.2).toFixed(1)),
      lingkar_pinggang: Number((66.0 + (idx % 4) * 2.5).toFixed(1)),
      sistolik: null,
      diastolik: null,
      imunisasi_diberikan: null,
      jenis_imunisasi: null,
      catatan: null,
    };
  }

  if (warga.kategori === 'usia_produktif') {
    let bb = Number((58.0 + (idx % 5) * 4.2 + (step % 2) * 0.3).toFixed(2));
    // Kasus peringatan perubahan besar: BB turun > 4 kg dibanding bulan lalu
    if (warga.kasusPerubahanBesar) {
      bb = monthsAgo === 0 ? 59.5 : 65.0;
    }
    return {
      bb,
      tb: Number((157.0 + (idx % 5) * 3.5).toFixed(1)),
      lingkar_kepala: null,
      lila: Number((27.0 + (idx % 4) * 1.1).toFixed(1)),
      lingkar_pinggang: Number((78.0 + (idx % 5) * 3.0).toFixed(1)),
      sistolik: 115 + (idx % 4) * 5,
      diastolik: 75 + (idx % 3) * 5,
      imunisasi_diberikan: null,
      jenis_imunisasi: null,
      catatan: warga.kasusPerubahanBesar && monthsAgo === 0 ? 'Perlu dicek ulang: berat badan turun signifikan dari bulan lalu' : null,
    };
  }

  // Lansia
  return {
    bb: Number((54.0 + (idx % 4) * 3.8).toFixed(2)),
    tb: Number((153.0 + (idx % 4) * 3.0).toFixed(1)),
    lingkar_kepala: null,
    lila: Number((25.5 + (idx % 3) * 1.0).toFixed(1)),
    lingkar_pinggang: Number((82.0 + (idx % 4) * 3.2).toFixed(1)),
    sistolik: 125 + (idx % 4) * 5,
    diastolik: 80 + (idx % 3) * 4,
    imunisasi_diberikan: null,
    jenis_imunisasi: null,
    catatan: monthsAgo === 0 ? 'Kondisi stabil, rutin jalan pagi' : null,
  };
}

async function runSeed() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Bersihkan data lama agar seed aman dijalankan ulang
    await client.query('TRUNCATE pemeriksaan, warga, users RESTART IDENTITY CASCADE');

    const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
    const userRes = await client.query(
      `INSERT INTO users (nama, username, password_hash, role, posyandu)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      ['Lilis Suryani', 'kader.rw03', passwordHash, 'kader', 'Posyandu RW 03 Kel. Made']
    );
    const kaderId = userRes.rows[0].id;

    const today = new Date();
    let totalPemeriksaan = 0;

    for (let i = 0; i < WARGA_FIKTIF.length; i++) {
      const w = WARGA_FIKTIF[i];
      const wargaRes = await client.query(
        `INSERT INTO warga (nik, nama, jenis_kelamin, tanggal_lahir, kategori, alamat, rt, rw, nama_wali, created_by)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
         RETURNING id`,
        [
          w.nik,
          w.nama,
          w.jenis_kelamin,
          w.tanggal_lahir,
          w.kategori,
          w.alamat,
          w.rt,
          w.rw,
          w.nama_wali,
          kaderId,
        ]
      );
      const wargaId = wargaRes.rows[0].id;

      // Isi riwayat 6 bulan terakhir (monthsAgo = 5..0).
      // Warga dengan belumHadirBulanIni = true dilewati untuk monthsAgo = 0.
      const startMonth = w.belumHadirBulanIni ? 1 : 0;
      for (let m = 5; m >= startMonth; m--) {
        const periode = getPeriodOffset(today, m);
        const data = buildMeasurement(w, i, m);

        await client.query(
          `INSERT INTO pemeriksaan (
             warga_id, periode_bulan, periode_tahun, tanggal_periksa,
             bb, tb, lingkar_kepala, lila, lingkar_pinggang,
             sistolik, diastolik, imunisasi_diberikan, jenis_imunisasi,
             catatan, kader_id
           ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)`,
          [
            wargaId,
            periode.bulan,
            periode.tahun,
            periode.tanggal,
            data.bb,
            data.tb,
            data.lingkar_kepala,
            data.lila,
            data.lingkar_pinggang,
            data.sistolik,
            data.diastolik,
            data.imunisasi_diberikan,
            data.jenis_imunisasi,
            data.catatan,
            kaderId,
          ]
        );
        totalPemeriksaan++;
      }
    }

    await client.query('COMMIT');
    console.log(
      `Seed berhasil: 1 akun kader (kader.rw03), ${WARGA_FIKTIF.length} warga fiktif, ${totalPemeriksaan} catatan pemeriksaan.`
    );
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    console.error(`Gagal menjalankan seed (kode: ${err.code || 'UNKNOWN'}): ${err.message}`);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

runSeed();
