import { describe, expect, it } from "vitest";
import laptops from "../../data/laptops.json";
import reference from "../../data/reference.json";
import {
  CRITERIA,
  computeSaw,
  filterLaptops,
  sanitizeWeights,
  type Laptop,
  type Weights,
} from "./saw";

const data = laptops as Laptop[];
const weights = reference.weights as Weights;

describe("Mesin SAW vs Hasil Jurnal (JIKO 2022)", () => {
  const out = computeSaw(data, weights);

  it("memproses seluruh 15 laptop penelitian jurnal", () => {
    expect(out).toHaveLength(15);
  });

  it("peringkat pertama adalah MSI SUMMIT E14 EVO dengan skor preferensi 27.85", () => {
    const top = out[0];
    expect(top.laptop.fullName).toBe("MSI SUMMIT E14 EVO");
    expect(top.score).toBeCloseTo(27.85, 2);
  });

  it("peringkat ke-2 adalah Asus Vivobook Pro 14 dan HP 250 G8 dengan skor ~26.78", () => {
    const rank2 = out.filter((o) => o.score >= 26.75 && o.score <= 26.79);
    expect(rank2.length).toBe(2);
    const names = rank2.map((o) => o.laptop.fullName);
    expect(names).toContain("Asus Vivobook Pro 14 K3400PH");
    expect(names).toContain("HP(Hawlett Packard) 250 G8");
  });

  it("peringkat ke-3 & ke-4 adalah HP Pavilion X360 dan Lenovo Ideapad Slim 3 dengan skor ~26.53", () => {
    const rank3 = out.filter((o) => o.score >= 26.50 && o.score <= 26.55);
    expect(rank3.length).toBe(2);
    const names = rank3.map((o) => o.laptop.fullName);
    expect(names).toContain("HP(Hawlett Packard) Pavilion X360 DY0063TU");
    expect(names).toContain("Lenovo Ideapad Slim 3 14");
  });

  it("peringkat terendah adalah Zyrex NB SKY 360 Touch Screen dengan skor 23.36/23.37", () => {
    const last = out[out.length - 1];
    expect(last.laptop.fullName).toBe("Zyrex NB SKY 360 Touch Screen");
    expect(last.score).toBeCloseTo(23.37, 1);
  });

  it("semua normalisasi r_ij berada dalam rentang 0 hingga 1", () => {
    for (const item of out) {
      for (const c of CRITERIA) {
        expect(item.r[c.key]).toBeGreaterThan(0);
        expect(item.r[c.key]).toBeLessThanOrEqual(1);
      }
    }
  });

  it("kontribusi kriteria w_j * r_ij dijumlahkan menjadi skor preferensi V", () => {
    for (const item of out) {
      const sum = CRITERIA.reduce((s, c) => s + item.contribution[c.key], 0);
      expect(item.score).toBeCloseTo(sum, 6);
    }
  });
});

describe("Perilaku Normalisasi dan Filter", () => {
  it("normalisasi cost = min/x dan benefit = x/max", () => {
    const sample: Laptop[] = [
      {
        id: 1,
        manufacturer: "Brand A",
        model: "A1",
        fullName: "Brand A A1",
        priceRange: "3jt - 5jt",
        priceEst: 4000000,
        screenSizeDesc: "14 inc",
        screenSize: 14,
        processorDesc: "Core i3",
        ramDesc: "4 GB",
        ramGb: 4,
        ramTypeDesc: "DDR4",
        storageDesc: "256GB SSD",
        storageGb: 256,
        bluetoothDesc: "Ada",
        webcamDesc: "Ada",
        c1_price: 1,
        c2_screen: 5,
        c3_processor: 3,
        c4_ram: 1,
        c5_ramType: 4,
        c6_storage: 2,
        c7_bluetooth: 5,
        c8_webcam: 5,
      },
      {
        id: 2,
        manufacturer: "Brand B",
        model: "B1",
        fullName: "Brand B B1",
        priceRange: "9jt - 11jt",
        priceEst: 10000000,
        screenSizeDesc: "14 inc",
        screenSize: 14,
        processorDesc: "Core i5",
        ramDesc: "8 GB",
        ramGb: 8,
        ramTypeDesc: "DDR4",
        storageDesc: "512GB SSD",
        storageGb: 512,
        bluetoothDesc: "Ada",
        webcamDesc: "Ada",
        c1_price: 3,
        c2_screen: 5,
        c3_processor: 4,
        c4_ram: 2,
        c5_ramType: 4,
        c6_storage: 3,
        c7_bluetooth: 5,
        c8_webcam: 5,
      },
    ];

    const out = computeSaw(sample, weights);
    const a = out.find((o) => o.laptop.id === 1)!;
    const b = out.find((o) => o.laptop.id === 2)!;

    // C1 Harga (Cost): min = 1. A = 1/1 = 1, B = 1/3 ≈ 0.333
    expect(a.r.c1_price).toBeCloseTo(1);
    expect(b.r.c1_price).toBeCloseTo(1 / 3);

    // C3 Processor (Benefit): max = 4. A = 3/4 = 0.75, B = 4/4 = 1
    expect(a.r.c3_processor).toBeCloseTo(0.75);
    expect(b.r.c3_processor).toBeCloseTo(1);
  });

  it("filter merek dan RAM bekerja dengan tepat", () => {
    const filtered = filterLaptops(data, {
      manufacturers: ["Asus"],
      minRamGb: 8,
    });
    expect(filtered.length).toBeGreaterThan(0);
    expect(filtered.every((l) => l.manufacturer === "Asus" && l.ramGb >= 8)).toBe(true);
  });

  it("sanitizeWeights menolak bila semua bobot 0", () => {
    const zeroWeights = {
      c1_price: 0,
      c2_screen: 0,
      c3_processor: 0,
      c4_ram: 0,
      c5_ramType: 0,
      c6_storage: 0,
      c7_bluetooth: 0,
      c8_webcam: 0,
    };
    expect(sanitizeWeights(zeroWeights)).toBeNull();
  });
});
