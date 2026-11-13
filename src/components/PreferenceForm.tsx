"use client";

import { useState } from "react";
import { CRITERIA, DEFAULT_WEIGHTS, type CriterionKey, type Weights } from "@/lib/saw";
import {
  Sparkles,
  Laptop,
  Coins,
  Tv,
  Cpu,
  Layers,
  MemoryStick,
  HardDrive,
  Bluetooth,
  Camera,
  RotateCcw,
  SlidersHorizontal,
  Filter,
  Check,
  ArrowRight,
} from "lucide-react";

interface Props {
  initial: {
    weights: Weights;
    maxPrice?: number;
    minRam?: number;
    brands: string[];
    processors: string[];
    storage: number[];
  };
  manufacturers: { name: string; count: number }[];
  priceRange: { min: number; max: number };
  availableProcessors: string[];
}

const SCALE_LABELS: Record<number, string> = {
  1: "Sangat Rendah (1)",
  2: "Rendah (2)",
  3: "Cukup / Sedang (3)",
  4: "Tinggi / Baik (4)",
  5: "Sangat Tinggi (5)",
};

// Preset bobot kepentingan (skala 1–5 seperti di jurnal)
const PRESETS: {
  name: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
  w: Weights;
}[] = [
  {
    name: "Standar Jurnal",
    hint: "Bobot penelitian asli: Layar, Bluetooth, Webcam = 5; Processor & Tipe RAM = 4; Harga & Storage = 3; RAM = 2",
    icon: Sparkles,
    w: { ...DEFAULT_WEIGHTS },
  },
  {
    name: "Performa & Komputasi",
    hint: "Fokus komputasi berat: Processor, RAM, Tipe RAM, dan SSD bernilai maksimal",
    icon: Cpu,
    w: {
      c1_price: 2,
      c2_screen: 4,
      c3_processor: 5,
      c4_ram: 5,
      c5_ramType: 5,
      c6_storage: 4,
      c7_bluetooth: 3,
      c8_webcam: 3,
    },
  },
  {
    name: "Pekerja Mobile & Daring",
    hint: "Fokus rapat virtual, konektivitas nirkabel, layar optimal, dan multitasking",
    icon: Laptop,
    w: {
      c1_price: 3,
      c2_screen: 5,
      c3_processor: 3,
      c4_ram: 4,
      c5_ramType: 4,
      c6_storage: 3,
      c7_bluetooth: 5,
      c8_webcam: 5,
    },
  },
  {
    name: "Hemat Anggaran",
    hint: "Prioritas utama harga terjangkau (bobot harga bernilai 5) dengan spesifikasi esensial",
    icon: Coins,
    w: {
      c1_price: 5,
      c2_screen: 3,
      c3_processor: 3,
      c4_ram: 3,
      c5_ramType: 2,
      c6_storage: 3,
      c7_bluetooth: 2,
      c8_webcam: 2,
    },
  },
];

const CRITERION_ICONS: Record<CriterionKey, React.ComponentType<{ className?: string }>> = {
  c1_price: Coins,
  c2_screen: Tv,
  c3_processor: Cpu,
  c4_ram: Layers,
  c5_ramType: MemoryStick,
  c6_storage: HardDrive,
  c7_bluetooth: Bluetooth,
  c8_webcam: Camera,
};

export default function PreferenceForm({
  initial,
  manufacturers,
  priceRange,
}: Props) {
  const [w, setW] = useState<Weights>(initial.weights);

  const isPresetActive = (presetWeights: Weights) => {
    return CRITERIA.every((c) => w[c.key] === presetWeights[c.key]);
  };

  const handleReset = () => {
    setW({ ...DEFAULT_WEIGHTS });
  };

  return (
    <form action="/hasil" method="get" className="grid gap-8">
      {/* 1. Prioritas Kriteria Section */}
      <section className="bg-white rounded-xl border border-slate-200 p-5 sm:p-7 shadow-sm">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-black tracking-tight">
                1. Konfigurasi Bobot Kriteria (SAW Weights)
              </h2>
              <p className="text-xs text-black font-medium">
                Tentukan tingkat prioritas 1 (terendah) hingga 5 (tertinggi) untuk 8 kriteria evaluasi model SAW.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="self-start sm:self-auto btn-secondary text-xs flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5 text-black" />
            <span>Reset ke Default Jurnal</span>
          </button>
        </div>

        {/* Preset Selectable Cards */}
        <div className="mb-8">
          <label className="text-xs font-bold text-black uppercase tracking-wider block mb-3">
            PILIH PROFIL PRESET KEBUTUHAN:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PRESETS.map((p) => {
              const active = isPresetActive(p.w);
              const Icon = p.icon;
              return (
                <button
                  type="button"
                  key={p.name}
                  onClick={() => setW({ ...p.w })}
                  className={`relative text-left p-4 rounded-xl border transition-all text-xs flex flex-col justify-between cursor-pointer ${
                    active
                      ? "bg-blue-50/70 border-blue-600 shadow-sm ring-1 ring-blue-600 text-blue-950"
                      : "bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-black"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${active ? "text-blue-600" : "text-black"}`} />
                        <span className={`font-bold ${active ? "text-blue-950" : "text-black"}`}>
                          {p.name}
                        </span>
                      </div>
                      {active && (
                        <div className="w-4 h-4 rounded bg-blue-600 text-white flex items-center justify-center">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      )}
                    </div>
                    <p className={`text-[11px] leading-relaxed font-normal ${active ? "text-blue-950" : "text-black"}`}>
                      {p.hint}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 8 Criteria Sliders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CRITERIA.map((c) => {
            const Icon = CRITERION_ICONS[c.key];
            const val = w[c.key] ?? c.defaultWeight;
            const isCost = c.type === "cost";

            return (
              <div
                key={c.key}
                className="p-4 rounded-xl bg-slate-50/80 border border-slate-200 hover:border-slate-300 transition-colors"
              >
                {/* Criterion Header */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-7 h-7 rounded flex items-center justify-center ${
                        isCost
                          ? "bg-amber-100 text-amber-700 border border-amber-300"
                          : "bg-blue-100 text-blue-700 border border-blue-300"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded border border-blue-200">
                          {c.code}
                        </span>
                        <span className="font-bold text-black text-sm">{c.label}</span>
                        <span
                          className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                            isCost
                              ? "bg-amber-100 text-amber-800 border border-amber-300"
                              : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                          }`}
                        >
                          {isCost ? "Cost" : "Benefit"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Active Value Box */}
                  <div className="flex items-center gap-1">
                    <span className="font-tabular font-bold text-sm text-blue-700 bg-white border border-slate-300 rounded px-2.5 py-0.5 text-center min-w-[2.25rem] shadow-xs">
                      {val}
                    </span>
                    <span className="text-[11px] text-black font-bold font-mono">/ 5</span>
                  </div>
                </div>

                {/* Scale Description - Full view */}
                <div className="text-[11px] text-black bg-white p-2.5 rounded-lg border border-slate-200 mb-3 leading-relaxed">
                  <span className="text-black font-bold">Rentang Skala Jurnal: </span>
                  <span className="text-black font-medium">{c.scaleDescription}</span>
                </div>

                {/* Slider Input with Precision Label */}
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="1"
                    name={`w_${c.key}`}
                    value={val}
                    onChange={(e) =>
                      setW((prev) => ({
                        ...prev,
                        [c.key]: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <span className="w-32 text-right text-[11px] font-bold text-black truncate font-tabular">
                    {SCALE_LABELS[val] ?? `${val}`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Filter Spesifikasi Section */}
      <section className="bg-white rounded-xl border border-slate-200 p-5 sm:p-7 shadow-sm">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
          <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
            <Filter className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-black tracking-tight">
              2. Filter Spesifikasi Tambahan (Opsional)
            </h2>
            <p className="text-xs text-black font-medium">
              Saring laptop berdasarkan batasan anggaran finansial, kapasitas RAM minimum, dan preferensi merek.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Filter Anggaran Maksimal */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <label htmlFor="maxPrice" className="text-xs font-bold text-black block mb-2">
              Batas Anggaran Maksimal:
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-xs text-black font-bold">Rp</span>
              <input
                type="number"
                id="maxPrice"
                name="maxPrice"
                defaultValue={initial.maxPrice}
                placeholder={`Contoh: ${priceRange.max.toLocaleString("id-ID")}`}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg bg-white border border-slate-300 text-black focus:outline-none focus:ring-1 focus:ring-blue-600 font-tabular font-semibold"
              />
            </div>
            <p className="text-[11px] text-black font-medium mt-1.5">
              Rentang harga dataset penelitian: Rp 3.000.000 – Rp 20.000.000
            </p>
          </div>

          {/* Filter RAM Minimum */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <label htmlFor="minRam" className="text-xs font-bold text-black block mb-2">
              Kapasitas RAM Minimum:
            </label>
            <select
              id="minRam"
              name="minRam"
              defaultValue={initial.minRam ?? ""}
              className="w-full px-3 py-2 text-xs rounded-lg bg-white border border-slate-300 text-black focus:outline-none focus:ring-1 focus:ring-blue-600 font-semibold"
            >
              <option value="">Semua Ukuran RAM</option>
              <option value="4">Minimal 4 GB</option>
              <option value="8">Minimal 8 GB</option>
              <option value="16">Minimal 16 GB</option>
            </select>
            <p className="text-[11px] text-black font-medium mt-1.5">
              Hanya menampilkan laptop yang memiliki RAM setara atau lebih
            </p>
          </div>

          {/* Opsi Top Hasil */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <label htmlFor="top" className="text-xs font-bold text-black block mb-2">
              Jumlah Laptop Ditampilkan:
            </label>
            <select
              id="top"
              name="top"
              defaultValue="15"
              className="w-full px-3 py-2 text-xs rounded-lg bg-white border border-slate-300 text-black focus:outline-none focus:ring-1 focus:ring-blue-600 font-semibold"
            >
              <option value="5">5 Teratas</option>
              <option value="10">10 Teratas</option>
              <option value="15">Semua 15 Laptop Penelitian</option>
            </select>
            <p className="text-[11px] text-black font-medium mt-1.5">
              Total 15 alternatif laptop pada jurnal rujukan
            </p>
          </div>
        </div>

        {/* Filter Merek Checkboxes */}
        <div className="mt-6 pt-5 border-t border-slate-200">
          <label className="text-xs font-bold text-black block mb-3">
            Pilih Merek Laptop Tertentu (Kosongkan untuk Semua Merek):
          </label>
          <div className="flex flex-wrap gap-2.5">
            {manufacturers.map((m) => {
              const checked = initial.brands.includes(m.name);
              return (
                <label
                  key={m.name}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer border transition-colors ${
                    checked
                      ? "bg-blue-50 border-blue-600 text-blue-700 font-bold"
                      : "bg-white border-slate-200 text-black hover:bg-slate-50 hover:border-slate-300 font-semibold"
                  }`}
                >
                  <input
                    type="checkbox"
                    name="brand"
                    value={m.name}
                    defaultChecked={checked}
                    className="rounded accent-blue-600"
                  />
                  <span>{m.name}</span>
                  <span className="text-[10px] text-black font-mono font-medium">({m.count})</span>
                </label>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Primary Action Button */}
      <div className="flex justify-center pt-2">
        <button
          type="submit"
          className="btn-primary px-10 py-3.5 text-sm font-bold flex items-center gap-3 shadow-sm"
        >
          <span>Mulai Analisis SAW</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
