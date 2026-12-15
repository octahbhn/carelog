import { formatAngkaId, formatSelisihAngka } from './formatAngka';

/**
 * Konfigurasi batas kewajaran input per kategori untuk mencegah salah ketik.
 * CATATAN PENTING: Angka ini BUKAN standar klinis/medis dan perlu dikonfirmasi
 * bersama pihak Puskesmas Kelurahan Made.
 */
export const BATAS_WAJAR = {
  bayi_balita: {
    bb: {
      min: 2,
      max: 25,
      label: 'Berat Badan',
      satuan: 'kg',
      step: 0.1,
      quickSteps: [-0.5, -0.1, 0.1, 0.5],
    },
    tb: {
      min: 40,
      max: 125,
      label: 'Tinggi/Panjang Badan',
      satuan: 'cm',
      step: 0.5,
      quickSteps: [-1, -0.5, 0.5, 1],
    },
    lingkar_kepala: {
      min: 30,
      max: 55,
      label: 'Lingkar Kepala',
      satuan: 'cm',
      step: 0.1,
      quickSteps: [-0.5, -0.1, 0.1, 0.5],
    },
    lila: {
      min: 8,
      max: 25,
      label: 'Lingkar Lengan Atas',
      satuan: 'cm',
      step: 0.1,
      quickSteps: [-0.5, -0.1, 0.1, 0.5],
    },
  },
  remaja: {
    bb: {
      min: 20,
      max: 120,
      label: 'Berat Badan',
      satuan: 'kg',
      step: 0.1,
      quickSteps: [-0.5, -0.1, 0.1, 0.5],
    },
    tb: {
      min: 100,
      max: 200,
      label: 'Tinggi Badan',
      satuan: 'cm',
      step: 0.5,
      quickSteps: [-1, -0.5, 0.5, 1],
    },
    lingkar_pinggang: {
      min: 40,
      max: 130,
      label: 'Lingkar Pinggang',
      satuan: 'cm',
      step: 0.5,
      quickSteps: [-1, -0.5, 0.5, 1],
    },
    lila: {
      min: 15,
      max: 40,
      label: 'Lingkar Lengan Atas',
      satuan: 'cm',
      step: 0.1,
      quickSteps: [-0.5, -0.1, 0.1, 0.5],
    },
  },
  usia_produktif: {
    bb: {
      min: 30,
      max: 200,
      label: 'Berat Badan',
      satuan: 'kg',
      step: 0.1,
      quickSteps: [-0.5, -0.1, 0.1, 0.5],
    },
    tb: {
      min: 120,
      max: 210,
      label: 'Tinggi Badan',
      satuan: 'cm',
      step: 0.5,
      quickSteps: [-1, -0.5, 0.5, 1],
    },
    lingkar_pinggang: {
      min: 50,
      max: 180,
      label: 'Lingkar Pinggang',
      satuan: 'cm',
      step: 0.5,
      quickSteps: [-1, -0.5, 0.5, 1],
    },
    lila: {
      min: 15,
      max: 50,
      label: 'Lingkar Lengan Atas',
      satuan: 'cm',
      step: 0.1,
      quickSteps: [-0.5, -0.1, 0.1, 0.5],
    },
    sistolik: {
      min: 60,
      max: 260,
      label: 'Tekanan Darah Sistolik',
      satuan: 'mmHg',
      step: 1,
      integerOnly: true,
      quickSteps: [-10, -5, 5, 10],
    },
    diastolik: {
      min: 40,
      max: 160,
      label: 'Tekanan Darah Diastolik',
      satuan: 'mmHg',
      step: 1,
      integerOnly: true,
      quickSteps: [-10, -5, 5, 10],
    },
  },
  lansia: {
    bb: {
      min: 30,
      max: 200,
      label: 'Berat Badan',
      satuan: 'kg',
      step: 0.1,
      quickSteps: [-0.5, -0.1, 0.1, 0.5],
    },
    tb: {
      min: 120,
      max: 210,
      label: 'Tinggi Badan',
      satuan: 'cm',
      step: 0.5,
      quickSteps: [-1, -0.5, 0.5, 1],
    },
    lingkar_pinggang: {
      min: 50,
      max: 180,
      label: 'Lingkar Pinggang',
      satuan: 'cm',
      step: 0.5,
      quickSteps: [-1, -0.5, 0.5, 1],
    },
    lila: {
      min: 15,
      max: 50,
      label: 'Lingkar Lengan Atas',
      satuan: 'cm',
      step: 0.1,
      quickSteps: [-0.5, -0.1, 0.1, 0.5],
    },
    sistolik: {
      min: 60,
      max: 260,
      label: 'Tekanan Darah Sistolik',
      satuan: 'mmHg',
      step: 1,
      integerOnly: true,
      quickSteps: [-10, -5, 5, 10],
    },
    diastolik: {
      min: 40,
      max: 160,
      label: 'Tekanan Darah Diastolik',
      satuan: 'mmHg',
      step: 1,
      integerOnly: true,
      quickSteps: [-10, -5, 5, 10],
    },
  },
};

export const FIELD_METRIK_KATEGORI = {
  bayi_balita: ['bb', 'tb', 'lingkar_kepala', 'lila'],
  remaja: ['bb', 'tb', 'lingkar_pinggang', 'lila'],
  usia_produktif: ['bb', 'tb', 'lingkar_pinggang', 'lila', 'sistolik', 'diastolik'],
  lansia: ['bb', 'tb', 'lingkar_pinggang', 'lila', 'sistolik', 'diastolik'],
};

function parseAngkaInput(raw) {
  if (raw === null || raw === undefined) return NaN;
  const normalized = String(raw).trim().replace(',', '.');
  if (!normalized) return NaN;
  return Number(normalized);
}

/**
 * Memvalidasi isian form pemeriksaan sesuai kategori warga.
 * Mengembalikan { valid, errors, cleanData }.
 */
export function validasiInputPemeriksaan(kategori, form = {}, todayIso = '') {
  const errors = {};
  const fields = FIELD_METRIK_KATEGORI[kategori];
  const bounds = BATAS_WAJAR[kategori];

  if (!fields || !bounds) {
    return {
      valid: false,
      errors: { kategori: 'Kategori warga tidak dikenali.' },
      cleanData: null,
    };
  }

  const tanggalPeriksa = String(form.tanggal_periksa || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggalPeriksa)) {
    errors.tanggal_periksa = 'Tanggal pemeriksaan wajib dipilih dari kalender.';
  } else if (todayIso && tanggalPeriksa > todayIso) {
    errors.tanggal_periksa =
      'Tanggal pemeriksaan tidak boleh di masa depan. Pilih tanggal hari ini atau sebelumnya.';
  } else if (todayIso && tanggalPeriksa.slice(0, 7) !== todayIso.slice(0, 7)) {
    errors.tanggal_periksa =
      'Tanggal pemeriksaan harus berada pada bulan berjalan saat ini.';
  }

  const cleanData = {
    tanggal_periksa: tanggalPeriksa,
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
      typeof form.catatan === 'string' && form.catatan.trim() !== ''
        ? form.catatan.trim()
        : null,
  };

  for (const field of fields) {
    const cfg = bounds[field];
    const rawVal = form[field];
    const isEmpty =
      rawVal === undefined || rawVal === null || String(rawVal).trim() === '';

    if (isEmpty) {
      errors[field] = `${cfg.label} wajib diisi (rentang wajar ${cfg.min}–${cfg.max} ${cfg.satuan}).`;
      continue;
    }

    const numVal = parseAngkaInput(rawVal);
    if (!Number.isFinite(numVal)) {
      errors[field] = `${cfg.label} harus berupa angka yang valid.`;
      continue;
    }

    if (cfg.integerOnly && !Number.isInteger(numVal)) {
      errors[field] = `${cfg.label} harus berupa angka bulat tanpa desimal.`;
      continue;
    }

    if (numVal < cfg.min || numVal > cfg.max) {
      errors[field] = `${cfg.label} berada di luar batas wajar ${cfg.min}–${cfg.max} ${cfg.satuan}. Periksa kembali angka yang diketik.`;
      continue;
    }

    cleanData[field] = numVal;
  }

  if (
    cleanData.sistolik !== null &&
    cleanData.diastolik !== null &&
    cleanData.sistolik <= cleanData.diastolik
  ) {
    errors.sistolik =
      'Tekanan darah sistolik (angka atas) harus lebih besar daripada diastolik (angka bawah).';
  }

  if (kategori === 'bayi_balita') {
    if (typeof form.imunisasi_diberikan !== 'boolean') {
      errors.imunisasi_diberikan =
        'Pilih apakah imunisasi diberikan atau tidak pada bulan ini.';
    } else {
      cleanData.imunisasi_diberikan = form.imunisasi_diberikan;
      if (form.imunisasi_diberikan === true) {
        const jenis = String(form.jenis_imunisasi || '').trim();
        if (jenis.length > 60) {
          errors.jenis_imunisasi = 'Jenis imunisasi maksimal 60 karakter.';
        } else {
          cleanData.jenis_imunisasi = jenis || null;
        }
      }
    }
  }

  if (cleanData.catatan && cleanData.catatan.length > 500) {
    errors.catatan = 'Catatan maksimal 500 karakter.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    cleanData,
  };
}

/**
 * Mendeteksi perubahan drastis dari pemeriksaan sebelumnya (peringatan, boleh lanjut setelah konfirmasi).
 */
export function deteksiPeringatanPerubahan(kategori, saatIni, sebelumnya) {
  const warnings = [];
  if (!sebelumnya || !saatIni) return warnings;

  if (
    saatIni.bb !== null &&
    saatIni.bb !== undefined &&
    sebelumnya.bb !== null &&
    sebelumnya.bb !== undefined
  ) {
    const prevBb = Number(sebelumnya.bb);
    const currBb = Number(saatIni.bb);
    if (Number.isFinite(prevBb) && Number.isFinite(currBb)) {
      const selisih = currBb - prevBb;
      const absSelisih = Math.abs(selisih);
      const persen = prevBb > 0 ? (absSelisih / prevBb) * 100 : 0;

      if (absSelisih > 4 || persen > 10) {
        const arah = selisih < 0 ? 'turun' : 'naik';
        warnings.push(
          `Berat badan ${arah} ${formatSelisihAngka(absSelisih)} kg dari bulan lalu (${formatAngkaId(
            prevBb
          )} kg). Apakah sudah benar?`
        );
      }
    }
  }

  if (
    kategori !== 'lansia' &&
    saatIni.tb !== null &&
    saatIni.tb !== undefined &&
    sebelumnya.tb !== null &&
    sebelumnya.tb !== undefined
  ) {
    const prevTb = Number(sebelumnya.tb);
    const currTb = Number(saatIni.tb);
    if (Number.isFinite(prevTb) && Number.isFinite(currTb)) {
      const turun = prevTb - currTb;
      if (turun > 1) {
        warnings.push(
          `Tinggi badan turun ${formatSelisihAngka(turun)} cm dari bulan lalu (${formatAngkaId(
            prevTb
          )} cm). Apakah sudah benar?`
        );
      }
    }
  }

  return warnings;
}
