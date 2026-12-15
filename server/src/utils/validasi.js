export const KATEGORI_VALID = [
  'bayi_balita',
  'remaja',
  'usia_produktif',
  'lansia',
];

/**
 * Batas kewajaran input per kategori untuk mencegah salah ketik.
 * Catatan: Angka ini BUKAN standar klinis/medis dan perlu dikonfirmasi bersama Puskesmas.
 */
export const BATAS_WAJAR = {
  bayi_balita: {
    bb: { min: 2, max: 25, label: 'Berat Badan', satuan: 'kg' },
    tb: { min: 40, max: 125, label: 'Tinggi/Panjang Badan', satuan: 'cm' },
    lingkar_kepala: { min: 30, max: 55, label: 'Lingkar Kepala', satuan: 'cm' },
    lila: { min: 8, max: 25, label: 'Lingkar Lengan Atas', satuan: 'cm' },
  },
  remaja: {
    bb: { min: 20, max: 120, label: 'Berat Badan', satuan: 'kg' },
    tb: { min: 100, max: 200, label: 'Tinggi Badan', satuan: 'cm' },
    lingkar_pinggang: { min: 40, max: 130, label: 'Lingkar Pinggang', satuan: 'cm' },
    lila: { min: 15, max: 40, label: 'Lingkar Lengan Atas', satuan: 'cm' },
  },
  usia_produktif: {
    bb: { min: 30, max: 200, label: 'Berat Badan', satuan: 'kg' },
    tb: { min: 120, max: 210, label: 'Tinggi Badan', satuan: 'cm' },
    lingkar_pinggang: { min: 50, max: 180, label: 'Lingkar Pinggang', satuan: 'cm' },
    lila: { min: 15, max: 50, label: 'Lingkar Lengan Atas', satuan: 'cm' },
    sistolik: { min: 60, max: 260, label: 'Tekanan Darah Sistolik', satuan: 'mmHg' },
    diastolik: { min: 40, max: 160, label: 'Tekanan Darah Diastolik', satuan: 'mmHg' },
  },
  lansia: {
    bb: { min: 30, max: 200, label: 'Berat Badan', satuan: 'kg' },
    tb: { min: 120, max: 210, label: 'Tinggi Badan', satuan: 'cm' },
    lingkar_pinggang: { min: 50, max: 180, label: 'Lingkar Pinggang', satuan: 'cm' },
    lila: { min: 15, max: 50, label: 'Lingkar Lengan Atas', satuan: 'cm' },
    sistolik: { min: 60, max: 260, label: 'Tekanan Darah Sistolik', satuan: 'mmHg' },
    diastolik: { min: 40, max: 160, label: 'Tekanan Darah Diastolik', satuan: 'mmHg' },
  },
};

const SEMUA_FIELD_METRIK = [
  'bb',
  'tb',
  'lingkar_kepala',
  'lila',
  'lingkar_pinggang',
  'sistolik',
  'diastolik',
  'imunisasi_diberikan',
  'jenis_imunisasi',
];

const FIELD_MILIK_KATEGORI = {
  bayi_balita: ['bb', 'tb', 'lingkar_kepala', 'lila', 'imunisasi_diberikan', 'jenis_imunisasi'],
  remaja: ['bb', 'tb', 'lingkar_pinggang', 'lila'],
  usia_produktif: ['bb', 'tb', 'lingkar_pinggang', 'lila', 'sistolik', 'diastolik'],
  lansia: ['bb', 'tb', 'lingkar_pinggang', 'lila', 'sistolik', 'diastolik'],
};

const FIELD_WAJIB_KATEGORI = {
  bayi_balita: ['bb', 'tb', 'lingkar_kepala', 'lila', 'imunisasi_diberikan'],
  remaja: ['bb', 'tb', 'lingkar_pinggang', 'lila'],
  usia_produktif: ['bb', 'tb', 'lingkar_pinggang', 'lila', 'sistolik', 'diastolik'],
  lansia: ['bb', 'tb', 'lingkar_pinggang', 'lila', 'sistolik', 'diastolik'],
};

function isValidIsoDate(dateStr) {
  if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.toISOString().slice(0, 10) === dateStr;
}

/**
 * Mengembalikan tanggal hari ini (YYYY-MM-DD) menurut zona waktu lokal Indonesia (Asia/Jakarta).
 */
export function getTodayWibIso(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/**
 * Validasi input registrasi warga baru.
 */
export function validasiWarga(payload = {}) {
  const errors = {};
  const nik = typeof payload.nik === 'string' ? payload.nik.trim() : '';
  const nama = typeof payload.nama === 'string' ? payload.nama.trim() : '';
  const jenis_kelamin =
    typeof payload.jenis_kelamin === 'string' ? payload.jenis_kelamin.trim().toUpperCase() : '';
  const tanggal_lahir = typeof payload.tanggal_lahir === 'string' ? payload.tanggal_lahir.trim() : '';
  const kategori = typeof payload.kategori === 'string' ? payload.kategori.trim() : '';
  const alamat = typeof payload.alamat === 'string' ? payload.alamat.trim() : null;
  const nama_wali = typeof payload.nama_wali === 'string' ? payload.nama_wali.trim() : null;

  if (!/^\d{16}$/.test(nik)) {
    errors.nik =
      nik.length === 0
        ? 'NIK wajib diisi dengan 16 angka.'
        : `NIK harus 16 angka. Anda baru mengisi ${nik.length} karakter yang sesuai.`;
  }

  if (!nama) {
    errors.nama = 'Nama warga wajib diisi.';
  } else if (nama.length > 100) {
    errors.nama = 'Nama warga maksimal 100 karakter.';
  }

  if (!['L', 'P'].includes(jenis_kelamin)) {
    errors.jenis_kelamin = 'Jenis kelamin wajib dipilih (L atau P).';
  }

  if (!isValidIsoDate(tanggal_lahir)) {
    errors.tanggal_lahir = 'Tanggal lahir wajib diisi dengan format YYYY-MM-DD yang valid.';
  } else {
    const todayIso = getTodayWibIso();
    if (tanggal_lahir > todayIso) {
      errors.tanggal_lahir = 'Tanggal lahir tidak boleh melebihi tanggal hari ini.';
    }
  }

  if (!KATEGORI_VALID.includes(kategori)) {
    errors.kategori =
      'Kategori wajib dipilih (bayi_balita, remaja, usia_produktif, atau lansia).';
  }

  let rt = null;
  if (payload.rt !== undefined && payload.rt !== null && payload.rt !== '') {
    const parsedRt = Number(payload.rt);
    if (!Number.isInteger(parsedRt) || parsedRt < 1 || parsedRt > 99) {
      errors.rt = 'RT harus berupa angka bulat antara 1 sampai 99.';
    } else {
      rt = parsedRt;
    }
  }

  let rw = null;
  if (payload.rw !== undefined && payload.rw !== null && payload.rw !== '') {
    const parsedRw = Number(payload.rw);
    if (!Number.isInteger(parsedRw) || parsedRw < 1 || parsedRw > 99) {
      errors.rw = 'RW harus berupa angka bulat antara 1 sampai 99.';
    } else {
      rw = parsedRw;
    }
  }

  if (nama_wali && nama_wali.length > 100) {
    errors.nama_wali = 'Nama wali maksimal 100 karakter.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: {
      nik,
      nama,
      jenis_kelamin,
      tanggal_lahir,
      kategori,
      alamat: alamat || null,
      rt,
      rw,
      nama_wali: nama_wali || null,
    },
  };
}

/**
 * Validasi input pemeriksaan dinamis sesuai kategori warga:
 * - Memeriksa tipe angka, rentang wajar per kategori, sistolik > diastolik.
 * - Field wajib harus terisi.
 * - Field yang bukan milik kategori harus bernilai null (ditolak jika dikirim nilai non-null).
 */
export function validasiPemeriksaan(
  kategori,
  payload = {},
  isUpdate = false,
  todayWibIso = getTodayWibIso()
) {
  const errors = {};

  if (!KATEGORI_VALID.includes(kategori)) {
    return {
      valid: false,
      errors: { kategori: 'Kategori warga tidak dikenali.' },
      data: null,
    };
  }

  // Validasi tanggal & penurunan periode dari tanggal_periksa untuk POST baru
  let periode_bulan = payload.periode_bulan;
  let periode_tahun = payload.periode_tahun;
  const tanggal_periksa =
    typeof payload.tanggal_periksa === 'string'
      ? payload.tanggal_periksa.trim()
      : payload.tanggal_periksa;

  if (!isUpdate || tanggal_periksa !== undefined) {
    if (!isValidIsoDate(tanggal_periksa)) {
      errors.tanggal_periksa = 'Tanggal periksa wajib diisi dengan format YYYY-MM-DD.';
    } else if (tanggal_periksa > todayWibIso) {
      errors.tanggal_periksa = 'Tanggal periksa tidak boleh melebihi tanggal hari ini.';
    } else if (!isUpdate && tanggal_periksa.slice(0, 7) !== todayWibIso.slice(0, 7)) {
      errors.tanggal_periksa = 'Tanggal pemeriksaan baru harus berada pada bulan berjalan saat ini.';
    }
  }

  if (!isUpdate) {
    if (isValidIsoDate(tanggal_periksa)) {
      periode_bulan = Number(tanggal_periksa.slice(5, 7));
      periode_tahun = Number(tanggal_periksa.slice(0, 4));
    }
  } else {
    if (periode_bulan !== undefined) {
      const bulanNum = Number(periode_bulan);
      if (!Number.isInteger(bulanNum) || bulanNum < 1 || bulanNum > 12) {
        errors.periode_bulan = 'Periode bulan harus angka bulat antara 1 sampai 12.';
      } else {
        periode_bulan = bulanNum;
      }
    }

    if (periode_tahun !== undefined) {
      const tahunNum = Number(periode_tahun);
      if (!Number.isInteger(tahunNum) || tahunNum < 2020 || tahunNum > 2100) {
        errors.periode_tahun = 'Periode tahun harus angka bulat antara 2020 sampai 2100.';
      } else {
        periode_tahun = tahunNum;
      }
    }
  }

  const allowedFields = FIELD_MILIK_KATEGORI[kategori];
  const requiredFields = FIELD_WAJIB_KATEGORI[kategori];
  const bounds = BATAS_WAJAR[kategori];

  const cleanData = {
    periode_bulan,
    periode_tahun,
    tanggal_periksa,
    bb: null,
    tb: null,
    lingkar_kepala: null,
    lila: null,
    lingkar_pinggang: null,
    sistolik: null,
    diastolik: null,
    imunisasi_diberikan: null,
    jenis_imunisasi: null,
    catatan:
      typeof payload.catatan === 'string' && payload.catatan.trim() !== ''
        ? payload.catatan.trim()
        : null,
  };

  for (const field of SEMUA_FIELD_METRIK) {
    const rawVal = payload[field];
    const isEmpty = rawVal === undefined || rawVal === null || rawVal === '';

    // 1. Field yang bukan milik kategori wajib null
    if (!allowedFields.includes(field)) {
      if (rawVal !== undefined && rawVal !== null) {
        errors[field] = `Kolom ${field} tidak berlaku untuk kategori ${kategori} dan harus null.`;
      }
      cleanData[field] = null;
      continue;
    }

    // 2. Field wajib per kategori
    if (isEmpty) {
      if (requiredFields.includes(field)) {
        const label = bounds[field]?.label || field;
        errors[field] = `${label} wajib diisi untuk kategori ${kategori}.`;
      }
      cleanData[field] = null;
      continue;
    }

    // 3. Validasi boolean & teks khusus bayi/balita
    if (field === 'imunisasi_diberikan') {
      if (typeof rawVal !== 'boolean') {
        errors.imunisasi_diberikan = 'Status imunisasi harus berupa boolean (true/false).';
      } else {
        cleanData.imunisasi_diberikan = rawVal;
      }
      continue;
    }

    if (field === 'jenis_imunisasi') {
      const text = typeof rawVal === 'string' ? rawVal.trim() : '';
      if (text.length > 60) {
        errors.jenis_imunisasi = 'Jenis imunisasi maksimal 60 karakter.';
      } else {
        cleanData.jenis_imunisasi = text || null;
      }
      continue;
    }

    // 4. Validasi angka dan rentang kewajaran
    const numVal = Number(rawVal);
    if (typeof rawVal === 'boolean' || !Number.isFinite(numVal)) {
      const label = bounds[field]?.label || field;
      errors[field] = `${label} harus berupa angka yang valid.`;
      continue;
    }

    if (field === 'sistolik' || field === 'diastolik') {
      if (!Number.isInteger(numVal)) {
        errors[field] = `${bounds[field].label} harus berupa angka bulat.`;
        continue;
      }
    }

    const { min, max, label, satuan } = bounds[field];
    if (numVal < min || numVal > max) {
      errors[field] = `${label} harus berada pada rentang wajar ${min}–${max} ${satuan}.`;
      continue;
    }

    cleanData[field] = numVal;
  }

  // Jika imunisasi_diberikan = false, kosongkan jenis_imunisasi secara aman
  if (kategori === 'bayi_balita' && cleanData.imunisasi_diberikan === false) {
    cleanData.jenis_imunisasi = null;
  }

  // Validasi sistolik > diastolik
  if (
    cleanData.sistolik !== null &&
    cleanData.diastolik !== null &&
    cleanData.sistolik <= cleanData.diastolik
  ) {
    errors.sistolik = 'Tekanan darah sistolik harus lebih besar daripada diastolik.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: cleanData,
  };
}

/**
 * Mendeteksi perubahan besar dibanding pemeriksaan bulan sebelumnya (peringatan, bukan error).
 */
export function deteksiPeringatanPerubahan(kategori, saatIni, sebelumnya) {
  const warnings = [];
  if (!sebelumnya) return warnings;

  if (saatIni.bb !== null && sebelumnya.bb !== null) {
    const prevBb = Number(sebelumnya.bb);
    const selisih = saatIni.bb - prevBb;
    const absSelisih = Math.abs(selisih);
    const persen = prevBb > 0 ? (absSelisih / prevBb) * 100 : 0;

    if (absSelisih > 4 || persen > 10) {
      const arah = selisih < 0 ? 'turun' : 'naik';
      warnings.push(
        `Berat badan ${arah} ${absSelisih.toFixed(1)} kg dari bulan lalu (${prevBb} kg). Apakah sudah benar?`
      );
    }
  }

  if (kategori !== 'lansia' && saatIni.tb !== null && sebelumnya.tb !== null) {
    const prevTb = Number(sebelumnya.tb);
    const turun = prevTb - saatIni.tb;
    if (turun > 1) {
      warnings.push(
        `Tinggi badan turun ${turun.toFixed(1)} cm dari bulan lalu (${prevTb} cm). Apakah sudah benar?`
      );
    }
  }

  return warnings;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validasi input registrasi akun Kader mandiri (tanpa membaca role dari client).
 */
export function validasiRegistrasiKader(payload = {}) {
  const errors = {};
  const nama = typeof payload.nama === 'string' ? payload.nama.trim() : '';
  const emailRaw = typeof payload.email === 'string' ? payload.email.trim() : '';
  const email = emailRaw.toLowerCase();
  const posyandu = typeof payload.posyandu === 'string' ? payload.posyandu.trim() : '';
  const kodeRegistrasi =
    typeof payload.kode_registrasi === 'string' ? payload.kode_registrasi.trim() : '';
  const password = typeof payload.password === 'string' ? payload.password : '';
  const konfirmasiPassword =
    typeof payload.konfirmasi_password === 'string' ? payload.konfirmasi_password : '';

  if (!nama) {
    errors.nama = 'Nama lengkap wajib diisi.';
  } else if (nama.length > 80) {
    errors.nama = 'Nama lengkap maksimal 80 karakter.';
  }

  if (!email) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (email.length > 120) {
    errors.email = 'Alamat email maksimal 120 karakter.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Format email tidak valid. Contoh: nama@posyandu.id.';
  }

  if (!posyandu) {
    errors.posyandu = 'Nama wilayah Posyandu wajib diisi.';
  } else if (posyandu.length > 80) {
    errors.posyandu = 'Nama wilayah Posyandu maksimal 80 karakter.';
  }

  if (!kodeRegistrasi) {
    errors.kode_registrasi = 'Kode registrasi Posyandu wajib diisi.';
  }

  if (!password) {
    errors.password = 'Kata sandi wajib diisi.';
  } else if (password.length < 8) {
    errors.password = 'Kata sandi minimal 8 karakter.';
  } else if (password.length > 72) {
    errors.password = 'Kata sandi maksimal 72 karakter.';
  }

  if (!konfirmasiPassword) {
    errors.konfirmasi_password = 'Konfirmasi kata sandi wajib diisi.';
  } else if (password && konfirmasiPassword !== password) {
    errors.konfirmasi_password = 'Konfirmasi kata sandi tidak cocok dengan kata sandi.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: {
      nama,
      email,
      posyandu,
      kode_registrasi: kodeRegistrasi,
      password,
    },
  };
}

/**
 * Validasi input login Kader berbasis email dan kata sandi.
 */
export function validasiLoginKader(payload = {}) {
  const errors = {};
  const emailRaw = typeof payload.email === 'string' ? payload.email.trim() : '';
  const email = emailRaw.toLowerCase();
  const password = typeof payload.password === 'string' ? payload.password : '';

  if (!email) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Format email tidak valid. Contoh: nama@posyandu.id.';
  }

  if (!password) {
    errors.password = 'Kata sandi wajib diisi.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: {
      email,
      password,
    },
  };
}

