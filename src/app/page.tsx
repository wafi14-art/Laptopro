import Link from "next/link";
import PreferenceForm from "@/components/PreferenceForm";
import { getLaptops, getManufacturers, getPriceRange, getProcessors } from "@/lib/db";
import { getLaptopImage } from "@/lib/images";
import { parseQuery, type SearchParams } from "@/lib/query";
import {
  Laptop,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Award,
  ChevronRight,
  Cpu,
  Layers,
  Scale,
  Database,
  SlidersHorizontal,
  FileSpreadsheet,
} from "lucide-react";

export default async function Home({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const p = parseQuery(await searchParams);
  const laptops = getLaptops();
  const manufacturers = getManufacturers();
  const priceRange = getPriceRange();
  const availableProcessors = getProcessors();

  // Top 1 Reference Laptop dari Jurnal: MSI SUMMIT E14 EVO (id 10, skor 27.85)
  const topLaptop = laptops.find((l) => l.id === 10) ?? laptops[0];

  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* 1. HERO SECTION (Clean White Theme Ala LaptopPro) */}
      <section className="bg-gradient-to-r from-slate-100 via-slate-50 to-blue-50/40 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                SISTEM PENDUKUNG KEPUTUSAN (SAW)
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-black leading-[1.15] tracking-tight">
                Find the Right Laptop <br />
                <span className="text-blue-600">Through Data-Driven Analysis.</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-black font-normal leading-relaxed max-w-xl">
                Evaluate and compare 15 laptop alternatives using the Simple Additive Weighting method, based on the JIKO
                2022 research model. Keputusan rekomendasi dihasilkan secara objektif melalui evaluasi 8 kriteria
                spesifikasi tanpa bias pemasaran.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#preferensi"
                  className="btn-primary text-sm px-6 py-3 font-bold flex items-center gap-2 shadow-sm"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Mulai Analisis SAW</span>
                </a>

                <a
                  href="#katalog"
                  className="btn-secondary text-sm px-5 py-3 font-semibold flex items-center gap-2"
                >
                  <Database className="w-4 h-4 text-black" />
                  <span>Lihat Dataset Laptop</span>
                </a>
              </div>

              {/* Research Metrics Overview */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-6 border-t border-slate-200/80 w-full text-xs text-black">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <div>
                    <div className="font-bold text-black font-tabular">15 Alternatif</div>
                    <span className="text-[11px] text-black font-medium">Laptop Penelitian</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Scale className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <div>
                    <div className="font-bold text-black font-tabular">8 Kriteria</div>
                    <span className="text-[11px] text-black font-medium">1 Cost &amp; 7 Benefit</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <div>
                    <div className="font-bold text-black font-tabular">Metode SAW</div>
                    <span className="text-[11px] text-black font-medium">Penjumlahan Terbobot</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <div>
                    <div className="font-bold text-black font-tabular">100% Terbuka</div>
                    <span className="text-[11px] text-black font-medium">Matriks Transparan</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Analytical Highlight Card */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-md bg-white p-5 rounded-2xl border border-slate-200 shadow-md">
                {/* Ranking Score Badge */}
                <div className="absolute -top-3 -right-3 z-10 w-20 h-20 rounded-full bg-blue-600 text-white flex flex-col items-center justify-center text-center p-2 shadow-md border-2 border-white">
                  <span className="text-[10px] font-bold uppercase leading-none">SKOR SAW</span>
                  <span className="text-base font-extrabold font-tabular leading-tight">27.85</span>
                  <span className="text-[9px] font-medium leading-none">PERINGKAT 1</span>
                </div>

                <div className="w-full h-60 relative overflow-hidden rounded-xl bg-slate-50 flex items-center justify-center mb-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getLaptopImage(topLaptop.id)}
                    alt={topLaptop.fullName}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>

                <div>
                  <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block">
                    Sorotan Analitis Rujukan Jurnal
                  </span>
                  <h3 className="text-base font-bold text-black">{topLaptop.fullName}</h3>
                  <p className="text-xs text-black mt-0.5 font-medium">
                    {topLaptop.screenSizeDesc} · {topLaptop.processorDesc} · {topLaptop.ramDesc} ({topLaptop.ramTypeDesc})
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-[10px] text-black font-semibold block">Rentang Harga</span>
                    <span className="font-bold text-black font-mono">{topLaptop.priceRange}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-black font-semibold block">Storage</span>
                    <span className="font-bold text-black">{topLaptop.storageDesc}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Peringkat 1 Jurnal JIKO
                  </span>
                  <Link
                    href={`/laptop/${topLaptop.id}`}
                    className="font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    <span>Detail Matriks</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. RESEARCH DATASET SUMMARY BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="rounded-2xl bg-[#0a1128] text-white p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5">
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block mb-1">
                DATASET PENELITIAN JIKO 2022
              </span>
              <h2 className="text-2xl font-black text-white">Evaluasi Multi-Merek Terverifikasi</h2>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Mencakup 15 model laptop dari produsen global terkemuka yang telah dinilai rating kecocokannya oleh
                para ahli dalam publikasi ilmiah.
              </p>
            </div>

            <div className="md:col-span-7 flex flex-wrap items-center justify-start md:justify-end gap-2.5">
              {manufacturers.map((m) => (
                <div
                  key={m.name}
                  className="px-3.5 py-1.5 rounded-lg bg-white/10 border border-white/15 text-white font-bold text-xs tracking-wide flex items-center gap-2"
                >
                  <span>{m.name}</span>
                  <span className="text-[10px] text-blue-300 font-mono font-normal">({m.count} Model)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. PREFERENCE FORM SECTION (SAW Configurator) */}
      <section id="preferensi" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block">
              ENGINE CONFIGURATION
            </span>
            <h2 className="text-2xl font-black text-black tracking-tight">
              Konfigurasi Bobot &amp; Preferensi Kriteria
            </h2>
          </div>
          <p className="text-xs text-black font-medium max-w-md text-left sm:text-right">
            Sesuaikan bobot 8 kriteria sesuai prioritas Anda. Nilai ternormalisasi r_ij dan preferensi V_i akan
            dihitung secara otomatis.
          </p>
        </div>

        <PreferenceForm
          initial={{
            weights: p.weights,
            maxPrice: p.filters.maxPrice,
            minRam: p.filters.minRamGb,
            brands: p.filters.manufacturers ?? [],
            processors: p.filters.processors ?? [],
            storage: p.filters.storageGb ?? [],
          }}
          manufacturers={manufacturers}
          priceRange={priceRange}
          availableProcessors={availableProcessors}
        />
      </section>

      {/* 4. DATASET 15 LAPTOP RESEARCH CATALOG */}
      <section id="katalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 pb-4 border-b border-slate-200">
          <div>
            <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block">
              RESEARCH ALTERNATIVES
            </span>
            <h2 className="text-2xl font-black text-black tracking-tight">
              Dataset 15 Alternatif Laptop
            </h2>
          </div>

          <Link
            href="/hasil"
            className="btn-secondary text-xs font-bold text-black flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>Lihat Peringkat &amp; Skor SAW</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {laptops.map((l) => (
            <div
              key={l.id}
              className="pro-card p-3.5 flex flex-col justify-between hover:shadow-md transition-shadow group"
            >
              <div>
                {/* Image Frame */}
                <div className="w-full h-36 rounded-lg bg-slate-50 overflow-hidden mb-3 relative flex items-center justify-center border border-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getLaptopImage(l.id)}
                    alt={l.fullName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {l.id === 10 && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-blue-600 text-white text-[10px] font-bold uppercase shadow-xs">
                      Rank #1 Jurnal
                    </span>
                  )}
                </div>

                {/* Brand & Model */}
                <span className="text-[10px] font-bold text-black uppercase tracking-wider block">
                  {l.manufacturer}
                </span>
                <h3 className="font-bold text-xs text-black group-hover:text-blue-600 transition-colors line-clamp-1">
                  {l.fullName}
                </h3>

                {/* Technical Specs */}
                <div className="mt-2 text-[11px] text-black space-y-1">
                  <div className="flex items-center justify-between text-black">
                    <span className="font-medium">Layar:</span>
                    <span className="font-bold">{l.screenSizeDesc}</span>
                  </div>
                  <div className="flex items-center justify-between text-black">
                    <span className="font-medium">CPU:</span>
                    <span className="font-bold">{l.processorDesc}</span>
                  </div>
                  <div className="flex items-center justify-between text-black">
                    <span className="font-medium">RAM:</span>
                    <span className="font-bold">{l.ramDesc} ({l.ramTypeDesc})</span>
                  </div>
                  <div className="flex items-center justify-between text-black">
                    <span className="font-medium">Storage:</span>
                    <span className="font-bold">{l.storageDesc}</span>
                  </div>
                </div>
              </div>

              {/* Price Range & Action */}
              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-black font-semibold block leading-none">Skala Harga</span>
                  <span className="text-xs font-bold text-black font-mono">{l.priceRange}</span>
                </div>

                <Link
                  href={`/laptop/${l.id}`}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-800"
                  title="Lihat Dekomposisi Perhitungan SAW"
                >
                  <span>Matriks</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY SIMPLE ADDITIVE WEIGHTING (SAW) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-extrabold text-black uppercase tracking-tight">
            MENGAPA METODE SIMPLE ADDITIVE WEIGHTING (SAW)?
          </h2>
          <p className="text-xs text-black font-medium mt-1">
            Kelebihan metode penjumlahan terbobot dalam sistem pendukung keputusan multikriteria
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="pro-card p-5 text-left flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                <Scale className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-black mb-1">Keputusan Objektif</h3>
              <p className="text-xs text-black leading-relaxed font-normal">
                Menghitung skor preferensi berdasarkan nilai kriteria nyata dan bobot keperluan tanpa bias subjektif.
              </p>
            </div>
          </div>

          <div className="pro-card p-5 text-left flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-black mb-1">Normalisasi Dinamis</h3>
              <p className="text-xs text-black leading-relaxed font-normal">
                Kriteria Biaya (Cost) dinormalisasi dengan min/x dan Keuntungan (Benefit) dinormalisasi dengan x/max.
              </p>
            </div>
          </div>

          <div className="pro-card p-5 text-left flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-black mb-1">Model Ilmiah Jurnal JIKO</h3>
              <p className="text-xs text-black leading-relaxed font-normal">
                Telah diuji dan dipublikasikan pada Jurnal Informatika dan Komputer (JIKO 2022) oleh peneliti ahli.
              </p>
            </div>
          </div>

          <div className="pro-card p-5 text-left flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center mb-3">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-black mb-1">100% Transparan</h3>
              <p className="text-xs text-black leading-relaxed font-normal">
                Setiap nilai r_ij, pembagi, bobot w_j, dan total kontribusi dapat diaudit pada halaman rincian.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
