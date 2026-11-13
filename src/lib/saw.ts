// Mesin SAW (Simple Additive Weighting) berdasarkan Jurnal:
// "Pemilihan Laptop Terbaik Menggunakan Metode Simple Additive Weighting" (JIKO, 2022)
// oleh Muhammad Reyhan Firdaus & Nia Nuraeni

export type CriterionKey =
  | "c1_price"
  | "c2_screen"
  | "c3_processor"
  | "c4_ram"
  | "c5_ramType"
  | "c6_storage"
  | "c7_bluetooth"
  | "c8_webcam";

export interface Laptop {
  id: number;
  manufacturer: string;
  model: string;
  fullName: string;
  priceRange: string;
  priceEst: number;
  screenSizeDesc: string;
  screenSize: number;
  processorDesc: string;
  ramDesc: string;
  ramGb: number;
  ramTypeDesc: string;
  storageDesc: string;
  storageGb: number;
  bluetoothDesc: string;
  webcamDesc: string;
  // Nilai bobot kecocokan alternatif (1 - 5) dari Tabel IV Jurnal:
  c1_price: number;
  c2_screen: number;
  c3_processor: number;
  c4_ram: number;
  c5_ramType: number;
  c6_storage: number;
  c7_bluetooth: number;
  c8_webcam: number;
}

export interface Criterion {
  key: CriterionKey;
  code: string;
  label: string;
  type: "benefit" | "cost";
  defaultWeight: number;
  scaleDescription: string;
}

export const CRITERIA: Criterion[] = [
  {
    key: "c1_price",
    code: "C1",
    label: "Harga",
    type: "cost",
    defaultWeight: 3,
    scaleDescription: "1: 3-5jt, 2: 6-8jt, 3: 9-11jt, 4: 12-14jt, 5: 15-20jt",
  },
  {
    key: "c2_screen",
    code: "C2",
    label: "Ukuran Layar",
    type: "benefit",
    defaultWeight: 5,
    scaleDescription: "1: 11-12 inc, 2: 17 inc, 3: 13 inc, 4: 16 inc, 5: 14-15 inc",
  },
  {
    key: "c3_processor",
    code: "C3",
    label: "Processor",
    type: "benefit",
    defaultWeight: 4,
    scaleDescription: "1: Pentium, 2: Celeron/Dual Core, 3: Core i3, 4: Core i5, 5: Core i7/i9",
  },
  {
    key: "c4_ram",
    code: "C4",
    label: "RAM",
    type: "benefit",
    defaultWeight: 2,
    scaleDescription: "1: 4GB, 2: 8GB, 3: 16GB, 4: 32GB, 5: 64GB",
  },
  {
    key: "c5_ramType",
    code: "C5",
    label: "Tipe RAM",
    type: "benefit",
    defaultWeight: 4,
    scaleDescription: "2: DDR2, 3: DDR3, 4: DDR4, 5: DDR5",
  },
  {
    key: "c6_storage",
    code: "C6",
    label: "Harddisk/SSD",
    type: "benefit",
    defaultWeight: 3,
    scaleDescription: "1: 128GB, 2: 256GB, 3: 512GB, 4: 1TB, 5: 2TB",
  },
  {
    key: "c7_bluetooth",
    code: "C7",
    label: "Bluetooth",
    type: "benefit",
    defaultWeight: 5,
    scaleDescription: "2: Tidak, 5: Ada",
  },
  {
    key: "c8_webcam",
    code: "C8",
    label: "Webcam",
    type: "benefit",
    defaultWeight: 5,
    scaleDescription: "2: Tidak, 5: Ada",
  },
];

export type Weights = Record<CriterionKey, number>;

export const DEFAULT_WEIGHTS: Weights = Object.fromEntries(
  CRITERIA.map((c) => [c.key, c.defaultWeight]),
) as Weights;

export interface Filters {
  maxPrice?: number;
  manufacturers?: string[];
  minRamGb?: number;
  processors?: string[];
  storageGb?: number[];
}

export interface RankedLaptop {
  laptop: Laptop;
  rank: number;
  score: number;
  /** nilai normalisasi r_ij per kriteria */
  r: Record<CriterionKey, number>;
  /** kontribusi w_j * r_ij per kriteria */
  contribution: Record<CriterionKey, number>;
}

/**
 * Memvalidasi dan membersihkan bobot. Mengembalikan null bila semua bobot 0/tidak valid.
 */
export function sanitizeWeights(raw: Partial<Weights>): Weights | null {
  const result = {} as Weights;
  let hasPositive = false;
  for (const c of CRITERIA) {
    const val = Number(raw[c.key] ?? c.defaultWeight);
    const validVal = Number.isFinite(val) && val >= 0 ? val : c.defaultWeight;
    result[c.key] = validVal;
    if (validVal > 0) hasPositive = true;
  }
  return hasPositive ? result : null;
}

export function filterLaptops(laptops: Laptop[], f: Filters): Laptop[] {
  return laptops.filter(
    (l) =>
      (f.maxPrice === undefined || l.priceEst <= f.maxPrice) &&
      (!f.manufacturers?.length || f.manufacturers.includes(l.manufacturer)) &&
      (f.minRamGb === undefined || l.ramGb >= f.minRamGb) &&
      (!f.processors?.length || f.processors.includes(l.processorDesc)) &&
      (!f.storageGb?.length || f.storageGb.includes(l.storageGb)),
  );
}

/**
 * Menghitung peringkat SAW sesuai rumus jurnal:
 * 1. Normalisasi:
 *    - Cost (C1 Harga): r_ij = min(x_j) / x_ij
 *    - Benefit (C2-C8): r_ij = x_ij / max(x_j)
 * 2. Perangkingan:
 *    - V_i = sum(w_j * r_ij)
 */
export function computeSaw(laptops: Laptop[], weights: Weights): RankedLaptop[] {
  if (laptops.length === 0) return [];
  const max = {} as Record<CriterionKey, number>;
  const min = {} as Record<CriterionKey, number>;

  for (const c of CRITERIA) {
    const col = laptops.map((l) => l[c.key]);
    max[c.key] = Math.max(...col);
    min[c.key] = Math.min(...col);
  }

  const scored = laptops.map((laptop) => {
    const r = {} as Record<CriterionKey, number>;
    const contribution = {} as Record<CriterionKey, number>;
    let score = 0;

    for (const c of CRITERIA) {
      const x = laptop[c.key];
      if (c.type === "benefit") {
        r[c.key] = max[c.key] === 0 ? 0 : x / max[c.key];
      } else {
        r[c.key] = x === 0 ? 0 : min[c.key] / x;
      }
      contribution[c.key] = (weights[c.key] ?? 0) * r[c.key];
      score += contribution[c.key];
    }

    return { laptop, score, r, contribution };
  });

  // Urutkan skor tertinggi; jika seri, harga lebih murah (C1 lebih kecil), lalu ID
  scored.sort(
    (a, b) =>
      b.score - a.score ||
      a.laptop.c1_price - b.laptop.c1_price ||
      a.laptop.priceEst - b.laptop.priceEst ||
      a.laptop.id - b.laptop.id,
  );

  return scored.map((s, i) => ({ ...s, rank: i + 1 }));
}
