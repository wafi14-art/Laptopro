import Link from "next/link";
import { CRITERIA } from "@/lib/saw";
import {
  BookOpen,
  Sparkles,
  Zap,
  FileText,
  SlidersHorizontal,
  Table,
  CheckCircle2,
  Award,
} from "lucide-react";

export const metadata = {
  title: "About Us & Dokumentasi Jurnal SAW · LaptopPro",
  description: "Dokumentasi metodologi Simple Additive Weighting (SAW) berdasarkan penelitian Jurnal JIKO 2022.",
};

const STEPS = [
  {
    step: "01",
    title: "Menentukan Kriteria (C_j)",
    desc: "Menetapkan 8 kriteria spesifikasi: C1 Harga (Cost), C2 Ukuran Layar, C3 Processor, C4 RAM, C5 Tipe Memori/RAM, C6 Harddisk/SSD, C7 Bluetooth, dan C8 Webcam (Benefit).",
  },
  {
    step: "02",
    title: "Menentukan Rating Kecocokan Alternatif (x_ij)",
    desc: "Setiap alternatif laptop dikonversi ke nilai skala 1–5 berdasarkan Tabel Kriteria (Tabel II Jurnal), misalnya harga Rp 9jt–11jt bernilai 3, RAM 8GB bernilai 2, dsb.",
  },
  {
    step: "03",
    title: "Normalisasi Matriks Keputusan (r_ij)",
    desc: "Kriteria Cost dinormalisasi dengan r_ij = min(x_j) / x_ij, sedangkan kriteria Benefit dinormalisasi dengan r_ij = x_ij / max(x_j).",
  },
  {
    step: "04",
    title: "Perkalian Matriks dengan Bobot Prioritas (V_i)",
    desc: "Menghitung nilai preferensi akhir: V_i = Σ (W_j × r_ij), di mana W_j adalah bobot prioritas masing-masing kriteria (Tabel III Jurnal).",
  },
  {
    step: "05",
    title: "Perangkingan Alternatif Laptop",
    desc: "Alternatif diurutkan dari nilai V_i terbesar ke terkecil. Nilai tertinggi menunjukkan alternatif laptop yang paling direkomendasikan.",
  },
];

const JOURNAL_RESULTS = [
  { rank: 1, name: "MSI SUMMIT E14 EVO", score: "27,85" },
  { rank: 2, name: "Asus Vivobook Pro 14 K3400PH", score: "26,78 / 26,75" },
  { rank: 2, name: "HP(Hawlett Packard) 250 G8", score: "26,78 / 26,75" },
  { rank: 4, name: "Lenovo Ideapad Slim 3 14", score: "26,53" },
  { rank: 4, name: "HP(Hawlett Packard) Pavilion X360 DY0063TU", score: "26,53" },
  { rank: 6, name: "Lenovo ThinkPad E14 G2", score: "26,38" },
  { rank: 7, name: "Asus A416JAO", score: "26,36" },
  { rank: 7, name: "Toshiba Satelite Pro C40H", score: "26,36" },
  { rank: 7, name: "Dell Vostro 15 3510", score: "26,36" },
  { rank: 7, name: "Infinix Inbox X2", score: "26,36" },
  { rank: 7, name: "Axio Slimbook 14", score: "26,36" },
  { rank: 12, name: "Acer Aspire 5 Slim A514", score: "26,11" },
  { rank: 13, name: "Acer Aspire 3 Slim A314", score: "25,36" },
  { rank: 14, name: "Avita Essential 14", score: "24,61" },
  { rank: 15, name: "Zyrex NB SKY 360 Touch Screen", score: "23,36" },
];

export default function Tentang() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-8">
      {/* Hero Header */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>DOKUMENTASI ILMIAH &amp; METODOLOGI</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Metode <span className="text-blue-600">Simple Additive Weighting (SAW)</span>
        </h1>

        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Sistem Pendukung Keputusan pada platform LaptopPro ini sepenuhnya mengadopsi formulasi perhitungan matematis dari jurnal ilmiah terpublikasi:
        </p>

        {/* Citation Box */}
        <div className="mt-6 p-5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1.5">
          <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Award className="w-4 h-4 text-blue-600" />
            <span>&quot;PEMILIHAN LAPTOP TERBAIK MENGGUNAKAN METODE SIMPLE ADDITIVE WEIGHTING&quot;</span>
          </div>
          <div><b>Penulis:</b> Muhammad Reyhan Firdaus &amp; Nia Nuraeni</div>
          <div><b>Publikasi:</b> JIKO (Jurnal Informatika dan Komputer), Vol. 6, No. 2, September 2022, hal. 218–222</div>
          <div><b>Afiliasi:</b> Program Studi Informatika, Universitas Nusa Mandiri</div>
          <div><b>Identitas:</b> e-ISSN: 2477-3964 — p-ISSN: 2477-4413</div>
        </div>
      </div>

      {/* 5 Tahapan Kerja SAW */}
      <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
          <Zap className="w-5 h-5 text-blue-600" />
          <span>5 Tahapan Algoritma SAW Berdasarkan Jurnal</span>
        </h2>

        <div className="grid gap-3.5">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors"
            >
              <div className="flex-shrink-0 font-mono text-sm font-black text-blue-600 w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                {s.step}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">{s.title}</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabel Kriteria & Bobot Prioritas */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <h2 className="font-bold text-slate-900 text-base">8 Kriteria &amp; Bobot Prioritas (Tabel III Jurnal)</h2>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-5 py-3.5">Kode</th>
                <th className="px-3 py-3.5">Nama Kriteria</th>
                <th className="px-3 py-3.5">Tipe Sifat</th>
                <th className="px-3 py-3.5 text-center">Bobot Prioritas (W_j)</th>
                <th className="px-5 py-3.5">Skala &amp; Pembobotan Data (Tabel II)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CRITERIA.map((c) => (
                <tr key={c.key} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5 font-mono font-bold text-blue-600">{c.code}</td>
                  <td className="px-3 py-3.5 font-bold text-slate-900">{c.label}</td>
                  <td className="px-3 py-3.5">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded text-[11px] font-bold uppercase ${c.type === "cost"
                          ? "bg-amber-100 text-amber-800 border border-amber-300"
                          : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                        }`}
                    >
                      {c.type === "cost" ? "Cost (Biaya)" : "Benefit (Keuntungan)"}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 text-center font-mono font-bold text-blue-600">
                    {c.defaultWeight}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-600">{c.scaleDescription}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Hasil Perangkingan Jurnal Asli */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Table className="w-5 h-5 text-blue-600" />
            <h2 className="font-bold text-slate-900 text-base">Hasil Perangkingan Rujukan (Tabel VII Jurnal)</h2>
          </div>
          <span className="text-xs text-slate-500 font-mono">15 Alternatif Laptop</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-5 py-3 w-16">Peringkat</th>
                <th className="px-3 py-3">Merek / Alternatif Laptop</th>
                <th className="px-5 py-3 text-right">Nilai Preferensi SAW (V)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {JOURNAL_RESULTS.map((r, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="px-5 py-2.5 font-mono font-bold text-xs text-slate-600">
                    {idx === 0 ? <span className="text-amber-600 font-black">🏆 #1</span> : `#${r.rank}`}
                  </td>
                  <td className="px-3 py-2.5 font-bold text-slate-900">{r.name}</td>
                  <td className="px-5 py-2.5 text-right font-mono text-blue-600 font-bold">{r.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tombol Mulai */}
      <div className="flex justify-center pt-2">
        <Link href="/#preferensi" className="btn-primary px-8 py-3 text-sm font-bold flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4" />
          <span>Mulai Konfigurasi Rekomendasi Laptop</span>
        </Link>
      </div>
    </div>
  );
}
