import Link from "next/link";
import { getLaptops } from "@/lib/db";
import { fmtDec, fmtInt } from "@/lib/format";
import { getLaptopImage } from "@/lib/images";
import { buildQuery, parseQuery, type SearchParams } from "@/lib/query";
import { CRITERIA, computeSaw, filterLaptops, sanitizeWeights, type CriterionKey } from "@/lib/saw";
import {
  ArrowLeft,
  Cpu,
  Layers,
  HardDrive,
  Calculator,
  Info,
  Trophy,
  Sparkles,
  AlertCircle,
  Coins,
  Tv,
  Bluetooth,
  Camera,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

export const metadata = {
  title: "Rincian Matriks Perhitungan SAW · LaptopPro",
  description: "Dekomposisi transparan perhitungan Simple Additive Weighting (SAW) berdasarkan Jurnal JIKO 2022.",
};

const CRITERION_SPEC_DESC: Record<CriterionKey, (l: any) => string> = {
  c1_price: (l) => l.priceRange,
  c2_screen: (l) => l.screenSizeDesc,
  c3_processor: (l) => l.processorDesc,
  c4_ram: (l) => l.ramDesc,
  c5_ramType: (l) => l.ramTypeDesc,
  c6_storage: (l) => l.storageDesc,
  c7_bluetooth: (l) => l.bluetoothDesc,
  c8_webcam: (l) => l.webcamDesc,
};

export default async function Detail({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { id } = await params;
  const p = parseQuery(await searchParams);
  const qs = buildQuery(p);
  const hasil = `/hasil?${qs}`;
  const w = sanitizeWeights(p.weights);
  const pool = filterLaptops(getLaptops(), p.filters);
  const ranked = w ? computeSaw(pool, w) : [];
  const item = ranked.find((o) => o.laptop.id === Number(id));

  if (!w || !item) {
    return (
      <div className="max-w-xl mx-auto my-16 p-8 bg-white border border-slate-200 rounded-2xl shadow-sm text-center">
        <div className="w-12 h-12 mx-auto rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-slate-900">Laptop Tidak Ditemukan</h1>
        <p className="mt-2 text-xs text-slate-500 leading-relaxed">
          Laptop ini tidak ada dalam hasil karena tersaring oleh batasan filter yang sedang aktif.
        </p>
        <div className="mt-6 flex justify-center">
          <Link href={hasil} className="btn-primary text-xs">
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Hasil Rekomendasi</span>
          </Link>
        </div>
      </div>
    );
  }

  const l = item.laptop;
  const maxContribution = Math.max(...CRITERIA.map((c) => item.contribution[c.key])) || 1;

  // Nilai Min / Max dari pool laptop untuk penjelasan pembagi
  const poolMinMax = {} as Record<CriterionKey, { min: number; max: number }>;
  for (const c of CRITERIA) {
    const col = pool.map((itemLaptop) => itemLaptop[c.key]);
    poolMinMax[c.key] = { min: Math.min(...col), max: Math.max(...col) };
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
      {/* Top Navigation Breadcrumb */}
      <div>
        <Link
          href={hasil}
          className="btn-secondary inline-flex items-center gap-2 text-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-blue-600" />
          <span>Kembali ke Daftar Perbandingan &amp; Hasil</span>
        </Link>
      </div>

      {/* Main Product Showcase Card */}
      <div className="pro-card p-6 bg-white border border-slate-200 shadow-sm text-black">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Laptop Image */}
          <div className="md:col-span-5 w-full h-72 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden relative flex items-center justify-center p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getLaptopImage(l.id)}
              alt={l.fullName}
              className="w-full h-full object-cover rounded-lg"
            />
            <span className="absolute top-3 left-3 px-3 py-1 rounded bg-blue-600 text-white text-xs font-black uppercase shadow">
              Peringkat #{item.rank}
            </span>
          </div>

          {/* Laptop Information */}
          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
                <Calculator className="w-3.5 h-3.5" /> DEKOMPOSISI METODE SAW
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                {l.fullName}
              </h1>
              <p className="text-xs text-black font-medium mt-1 mb-4">
                Merek: <b className="text-black font-bold">{l.manufacturer}</b> · Model: <b className="text-black font-bold">{l.model}</b>
              </p>
            </div>

            {/* Total Preference Score Banner */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between mb-4">
              <div>
                <span className="text-[11px] font-bold text-black uppercase tracking-wider block">
                  Total Nilai Preferensi SAW (V)
                </span>
                <div className="text-3xl font-black font-tabular text-blue-600">
                  {fmtDec(item.score, 2)}
                </div>
              </div>
              <div className="text-right text-xs text-black font-medium">
                Peringkat <b className="text-black font-bold">#{item.rank}</b> dari {ranked.length} alternatif
              </div>
            </div>

            {/* Quick Spec Matrix Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-black font-semibold block">C1 Harga</span>
                <span className="font-bold text-black font-mono">{l.priceRange}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-black font-semibold block">C2 Layar</span>
                <span className="font-bold text-black">{l.screenSizeDesc}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-black font-semibold block">C3 Processor</span>
                <span className="font-bold text-black">{l.processorDesc}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-black font-semibold block">C4 &amp; C5 RAM</span>
                <span className="font-bold text-black">{l.ramDesc} ({l.ramTypeDesc})</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Breakdown Matrix Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden text-black">
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-blue-600" />
            <h2 className="font-bold text-black text-sm sm:text-base">
              Tabel Dekomposisi Perhitungan SAW (8 Kriteria)
            </h2>
          </div>
          <span className="text-xs text-black font-mono font-semibold">Rumus Jurnal: V = Σ (W_j × r_ij)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[50rem] text-sm text-left">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-black">
              <tr>
                <th className="px-5 py-3.5">Kriteria (C_j)</th>
                <th className="px-3 py-3.5">Spesifikasi Alternatif</th>
                <th className="px-3 py-3.5 text-center">Nilai Skala (x_ij)</th>
                <th className="px-3 py-3.5 text-center">Tipe Kriteria</th>
                <th className="px-3 py-3.5 text-center">Pembagi Min/Max</th>
                <th className="px-3 py-3.5 text-right">Normalisasi (r_ij)</th>
                <th className="px-3 py-3.5 text-right">Bobot (W_j)</th>
                <th className="w-52 px-5 py-3.5 text-right">Kontribusi (W_j × r_ij)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CRITERIA.map((c) => {
                const isCost = c.type === "cost";
                const xVal = l[c.key];
                const specText = CRITERION_SPEC_DESC[c.key](l);
                const divider = isCost ? poolMinMax[c.key].min : poolMinMax[c.key].max;
                const rVal = item.r[c.key];
                const weightVal = w[c.key] ?? c.defaultWeight;
                const contrib = item.contribution[c.key];

                return (
                  <tr key={c.key} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded border border-blue-200">
                          {c.code}
                        </span>
                        <span className="font-bold text-black">{c.label}</span>
                      </div>
                    </td>

                    <td className="px-3 py-3.5 text-black font-medium">
                      {specText}
                    </td>

                    <td className="px-3 py-3.5 text-center font-mono font-bold text-black">
                      {xVal}
                    </td>

                    <td className="px-3 py-3.5 text-center">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold uppercase ${
                          isCost
                            ? "bg-amber-100 text-amber-800 border border-amber-300"
                            : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                        }`}
                      >
                        {isCost ? "Cost" : "Benefit"}
                      </span>
                    </td>

                    <td className="px-3 py-3.5 text-center font-mono text-xs text-black font-semibold">
                      {isCost ? `Min = ${divider}` : `Max = ${divider}`}
                    </td>

                    <td className="px-3 py-3.5 text-right font-mono font-bold text-black">
                      {fmtDec(rVal, 2)}
                    </td>

                    <td className="px-3 py-3.5 text-right font-mono font-bold text-blue-600">
                      {weightVal}
                    </td>

                    <td className="px-5 py-3.5 text-right font-mono font-bold text-black font-tabular">
                      {fmtDec(contrib, 2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-slate-50 font-bold border-t border-slate-200">
                <td className="px-5 py-4 text-slate-900" colSpan={7}>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <span>Total Nilai Preferensi Akhir V_i = Σ (W_j × r_ij)</span>
                  </div>
                </td>
                <td className="px-5 py-4 text-right">
                  <span className="font-mono text-lg font-black text-blue-600 font-tabular">
                    {fmtDec(item.score, 2)}
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Info Explanation Card */}
      <div className="p-5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-slate-700 flex items-start gap-3.5">
        <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <p className="font-bold text-slate-900 text-sm mb-1">
            Penjelasan Formula Perhitungan SAW (Firdaus &amp; Nuraeni, 2022):
          </p>
          <ul className="list-disc list-inside space-y-1 text-slate-600">
            <li>
              <b>Kriteria Biaya (Cost - C1 Harga):</b> r_i1 = Min(C1) / x_i1 = 1 / x_i1. Semakin murah harga laptop, nilai
              normalisasinya semakin tinggi mendekati 1.
            </li>
            <li>
              <b>Kriteria Keuntungan (Benefit - C2 s/d C8):</b> r_ij = x_ij / Max(C_j). Semakin tinggi spesifikasi laptop, semakin tinggi nilainya.
            </li>
            <li>
              <b>Nilai Preferensi (V_i):</b> V_i = Σ (W_j × r_ij), di mana W_j adalah bobot prioritas kriteria.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
