import Link from "next/link";
import { getLaptops } from "@/lib/db";
import { fmtDec, fmtInt } from "@/lib/format";
import { getLaptopImage } from "@/lib/images";
import { buildQuery, parseQuery, type SearchParams } from "@/lib/query";
import { CRITERIA, computeSaw, filterLaptops, sanitizeWeights } from "@/lib/saw";
import {
  SlidersHorizontal,
  Trophy,
  ChevronRight,
  AlertCircle,
  Sparkles,
  Layers,
  HardDrive,
  Cpu,
  Tv,
  Coins,
  Bluetooth,
  Camera,
  ArrowLeft,
  CheckCircle2,
  Scale,
} from "lucide-react";

export const metadata = {
  title: "Laptop Comparison & SAW Results · LaptopPro",
  description: "Hasil perangkingan laptop terbaik berdasarkan metode Simple Additive Weighting (SAW).",
};

export default async function Hasil({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const p = parseQuery(await searchParams);
  const back = `/?${buildQuery(p)}`;
  const w = sanitizeWeights(p.weights);

  if (!w) {
    return (
      <div className="max-w-xl mx-auto my-16 p-8 bg-white border border-slate-200 rounded-2xl shadow-sm text-center">
        <div className="w-12 h-12 mx-auto rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-slate-900">Bobot Belum Dikonfigurasi</h1>
        <p className="mt-2 text-xs text-slate-500 leading-relaxed">
          Setidaknya satu kriteria harus memiliki bobot lebih dari 0 agar perhitungan SAW dapat dijalankan.
        </p>
        <div className="mt-6 flex justify-center">
          <Link href={back} className="btn-primary text-xs">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Kembali ke Konfigurasi Bobot</span>
          </Link>
        </div>
      </div>
    );
  }

  const pool = filterLaptops(getLaptops(), p.filters);
  const ranked = computeSaw(pool, w);

  if (ranked.length === 0) {
    return (
      <div className="max-w-xl mx-auto my-16 p-8 bg-white border border-slate-200 rounded-2xl shadow-sm text-center">
        <div className="w-12 h-12 mx-auto rounded-full bg-slate-100 text-slate-600 flex items-center justify-center mb-4">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-slate-900">Tidak Ada Laptop yang Cocok</h1>
        <p className="mt-2 text-xs text-slate-500 leading-relaxed">
          Tidak ada laptop yang memenuhi anggaran atau filter yang dipilih. Coba naikkan batas anggaran atau hapus
          sebagian filter merek.
        </p>
        <div className="mt-6 flex justify-center">
          <Link href={back} className="btn-primary text-xs">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Ubah Parameter &amp; Filter</span>
          </Link>
        </div>
      </div>
    );
  }

  const shown = ranked.slice(0, p.top);
  const qs = buildQuery(p);
  const top1 = ranked[0];
  const maxPossibleScore = CRITERIA.reduce((sum, c) => sum + (w[c.key] ?? c.defaultWeight), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8 text-black">
      {/* 1. Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            HASIL PERHITUNGAN SAW JURNAL JIKO 2022
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
            Laptop Comparison &amp; Ranking Results
          </h1>
          <p className="text-xs sm:text-sm text-black font-medium mt-1">
            Ditemukan <span className="font-bold text-blue-600">{ranked.length} laptop</span> yang memenuhi kriteria;
            menampilkan <span className="font-bold text-black">{shown.length} teratas</span> berdasarkan nilai preferensi tertinggi.
          </p>
        </div>

        <Link href={back} className="btn-secondary self-start sm:self-auto text-xs text-black">
          <SlidersHorizontal className="w-4 h-4 text-blue-600" />
          <span>Ubah Parameter &amp; Filter</span>
        </Link>
      </div>

      {/* 2. Active Parameters Bar */}
      <div className="flex flex-wrap items-center gap-2 text-xs bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <span className="text-black font-bold mr-1">Bobot Aktif:</span>
        {CRITERIA.map((c) => (
          <span
            key={c.key}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-50 border border-slate-200 text-black"
          >
            <span className="text-black font-mono text-[11px] font-semibold">{c.code} ({c.label}):</span>
            <b className="font-bold text-blue-600 font-tabular">{w[c.key]}</b>
          </span>
        ))}

        {(p.filters.maxPrice || p.filters.minRamGb || p.filters.manufacturers?.length) && (
          <span className="text-black font-bold ml-2 mr-1">| Filter:</span>
        )}
        {p.filters.maxPrice && (
          <span className="px-2.5 py-1 rounded bg-blue-50 border border-blue-200 text-blue-700 font-medium">
            Maks. Rp {fmtInt(p.filters.maxPrice)}
          </span>
        )}
        {p.filters.minRamGb && (
          <span className="px-2.5 py-1 rounded bg-blue-50 border border-blue-200 text-blue-700 font-medium">
            RAM ≥ {p.filters.minRamGb} GB
          </span>
        )}
        {p.filters.manufacturers?.length ? (
          <span className="px-2.5 py-1 rounded bg-blue-50 border border-blue-200 text-blue-700 font-medium">
            Merek: {p.filters.manufacturers.join(", ")}
          </span>
        ) : null}
      </div>

      {/* 3. Top 1 Spotlight Card (Comparison Results Style) */}
      {top1 && (
        <div className="pro-card p-6 bg-gradient-to-r from-blue-50/50 via-white to-slate-50 border-2 border-blue-500/30">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Image */}
            <div className="md:col-span-4 w-full h-56 rounded-xl bg-white border border-slate-200 overflow-hidden relative flex items-center justify-center p-2 shadow-xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getLaptopImage(top1.laptop.id)}
                alt={top1.laptop.fullName}
                className="w-full h-full object-cover rounded-lg hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-blue-600 text-white text-xs font-black uppercase tracking-wider shadow">
                🏆 RANK #1
              </span>
            </div>

            {/* Info */}
            <div className="md:col-span-5 flex flex-col justify-center">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
                REKOMENDASI TERBAIK (PILIHAN UTAMA)
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-black leading-tight">
                {top1.laptop.fullName}
              </h2>
              <p className="text-xs text-black font-medium mt-1 mb-3">
                {top1.laptop.manufacturer} · {top1.laptop.model}
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs text-black">
                <div className="p-2 rounded bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-black font-bold block">Skala Harga</span>
                  <span className="font-bold text-black font-mono">{top1.laptop.priceRange}</span>
                </div>
                <div className="p-2 rounded bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-black font-bold block">Layar</span>
                  <span className="font-bold text-black">{top1.laptop.screenSizeDesc}</span>
                </div>
                <div className="p-2 rounded bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-black font-bold block">Processor</span>
                  <span className="font-bold text-black">{top1.laptop.processorDesc}</span>
                </div>
                <div className="p-2 rounded bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-black font-bold block">RAM &amp; Storage</span>
                  <span className="font-bold text-black">{top1.laptop.ramDesc} · {top1.laptop.storageDesc}</span>
                </div>
              </div>
            </div>

            {/* Total Score & Action */}
            <div className="md:col-span-3 flex flex-col items-center md:items-end justify-center text-center md:text-right border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-6">
              <span className="text-xs font-bold text-black uppercase tracking-wider">
                Total SAW Score (V)
              </span>
              <div className="text-4xl sm:text-5xl font-black font-tabular text-blue-600 my-1">
                {fmtDec(top1.score, 2)}
              </div>
              <span className="text-[11px] text-black font-medium mb-4">
                Nilai Preferensi Tertinggi
              </span>

              <Link
                href={`/laptop/${top1.laptop.id}?${qs}`}
                className="btn-primary text-xs w-full justify-center py-2.5 font-bold"
              >
                <span>Lihat Perhitungan Matriks</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* 4. Ranked Comparative Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden text-black">
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-blue-600" />
            <h2 className="font-bold text-black text-sm sm:text-base">
              Tabel Perbandingan &amp; Perangkingan 15 Laptop (SAW Engine)
            </h2>
          </div>
          <span className="text-xs text-black font-mono font-semibold">Formula: V_i = Σ (W_j × r_ij)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[50rem] text-sm text-left">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-black">
              <tr>
                <th className="px-5 py-3.5 w-16 text-center">Rank</th>
                <th className="px-4 py-3.5">Laptop</th>
                <th className="px-3 py-3.5">Harga</th>
                <th className="px-3 py-3.5">Layar</th>
                <th className="px-3 py-3.5">Processor</th>
                <th className="px-3 py-3.5">RAM</th>
                <th className="px-3 py-3.5">Storage</th>
                <th className="w-52 px-4 py-3.5">Skor Preferensi (V)</th>
                <th className="px-5 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {shown.map((o) => {
                const isTop1 = o.rank === 1;
                const isTop2 = o.rank === 2;
                const isTop3 = o.rank === 3;
                const pct = Math.min(100, Math.max(5, (o.score / maxPossibleScore) * 100));

                return (
                  <tr
                    key={o.laptop.id}
                    className={`transition-colors hover:bg-slate-50/80 ${
                      isTop1 ? "bg-blue-50/40" : ""
                    }`}
                  >
                    {/* Rank */}
                    <td className="px-5 py-3.5 text-center font-bold">
                      {isTop1 ? (
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-500 text-white text-xs font-black shadow-xs">
                          1
                        </span>
                      ) : isTop2 ? (
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-400 text-white text-xs font-bold">
                          2
                        </span>
                      ) : isTop3 ? (
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-700 text-white text-xs font-bold">
                          3
                        </span>
                      ) : (
                        <span className="text-black font-mono text-xs font-bold">#{o.rank}</span>
                      )}
                    </td>

                    {/* Laptop Info with Thumbnail */}
                    <td className="px-4 py-3.5 font-medium text-black">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded bg-slate-100 border border-slate-200 overflow-hidden flex-shrink-0 flex items-center justify-center">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={getLaptopImage(o.laptop.id)}
                            alt={o.laptop.fullName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="font-bold text-xs sm:text-sm text-black">{o.laptop.fullName}</div>
                          <span className="text-[11px] text-black font-medium">{o.laptop.manufacturer}</span>
                        </div>
                      </div>
                    </td>

                    {/* Price Range */}
                    <td className="px-3 py-3.5 font-mono text-xs text-black font-medium">
                      {o.laptop.priceRange}
                    </td>

                    {/* Screen */}
                    <td className="px-3 py-3.5 text-xs text-black font-medium">
                      {o.laptop.screenSizeDesc}
                    </td>

                    {/* Processor */}
                    <td className="px-3 py-3.5 text-xs text-black font-medium">
                      <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-black font-semibold border border-slate-200">
                        {o.laptop.processorDesc}
                      </span>
                    </td>

                    {/* RAM */}
                    <td className="px-3 py-3.5 text-xs text-black font-medium">
                      {o.laptop.ramDesc} <span className="text-black font-mono text-[10px] font-bold">({o.laptop.ramTypeDesc})</span>
                    </td>

                    {/* Storage */}
                    <td className="px-3 py-3.5 text-xs text-black font-medium">
                      {o.laptop.storageDesc}
                    </td>

                    {/* Score SAW */}
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="h-2 flex-1 rounded-full bg-slate-100 border border-slate-200 overflow-hidden"
                          aria-hidden
                        >
                          <div
                            className="h-full rounded-full bg-blue-600 transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-14 text-right font-mono font-bold text-xs text-blue-700 font-tabular">
                          {fmtDec(o.score, 2)}
                        </span>
                      </div>
                    </td>

                    {/* Action */}
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={`/laptop/${o.laptop.id}?${qs}`}
                        className="btn-secondary py-1 px-2.5 text-xs text-black"
                      >
                        <span>Rincian</span>
                        <ChevronRight className="w-3.5 h-3.5 text-blue-600" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
