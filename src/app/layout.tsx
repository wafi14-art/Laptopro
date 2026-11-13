import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import { Laptop, BookOpen, CheckCircle2, ShieldCheck, Scale, Database } from "lucide-react";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "LaptopPro · Power Your Potential | Laptop Recommendation & Decision Support System",
  description:
    "Find the Right Laptop Through Data-Driven Analysis. Sistem Pendukung Keputusan Pemilihan Laptop Menggunakan Metode Simple Additive Weighting (SAW) Berdasarkan Jurnal JIKO 2022.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`light ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen antialiased bg-[#f8fafc] text-black font-sans flex flex-col justify-between">
        {/* Main LaptopPro Navbar */}
        <Navbar />

        {/* Page Content Container */}
        <main className="w-full flex-1">
          {children}
        </main>

        {/* Academic / Technical Footer (Dark Navy) */}
        <footer className="bg-[#0a1128] text-slate-400 text-xs pt-12 pb-8 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
              {/* Col 1: Brand & Purpose */}
              <div className="lg:col-span-1">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                    <Laptop className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-extrabold text-lg tracking-tight text-white leading-none">
                      Laptop<span className="text-blue-500">Pro</span>
                    </span>
                    <span className="text-[10px] tracking-wider text-slate-400 uppercase font-semibold mt-0.5">
                      Power Your Potential
                    </span>
                  </div>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed mb-4">
                  Sistem Pendukung Keputusan (Decision Support System) pemilihan laptop terbaik menggunakan algoritma{" "}
                  <b>Simple Additive Weighting (SAW)</b>. Dirancang untuk memberikan rekomendasi spesifikasi laptop yang
                  objektif dan transparan.
                </p>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-300">
                  <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">
                    SAW Method
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">
                    15 Alternatif
                  </span>
                </div>
              </div>

              {/* Col 2: Navigation Links */}
              <div>
                <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3 flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                  <span>NAVIGASI SISTEM</span>
                </h4>
                <ul className="space-y-2 text-slate-400">
                  <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                  <li><a href="/#preferensi" className="hover:text-white transition-colors">Konfigurasi Preferensi</a></li>
                  <li><a href="/hasil" className="hover:text-white transition-colors">Hasil Rekomendasi SAW</a></li>
                  <li><a href="/#katalog" className="hover:text-white transition-colors">Dataset 15 Laptop</a></li>
                  <li><a href="/tentang" className="hover:text-white transition-colors">Metodologi &amp; Jurnal</a></li>
                </ul>
              </div>

              {/* Col 3: Evaluated Criteria */}
              <div>
                <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Scale className="w-3.5 h-3.5 text-blue-400" />
                  <span>8 KRITERIA PENILAIAN</span>
                </h4>
                <ul className="space-y-1.5 text-slate-400 text-[11px]">
                  <li>C1: Harga Laptop <span className="text-amber-400 font-mono">(Cost)</span></li>
                  <li>C2: Ukuran Layar <span className="text-emerald-400 font-mono">(Benefit)</span></li>
                  <li>C3: Processor <span className="text-emerald-400 font-mono">(Benefit)</span></li>
                  <li>C4: RAM &amp; C5: Tipe RAM <span className="text-emerald-400 font-mono">(Benefit)</span></li>
                  <li>C6: Storage SSD/HDD <span className="text-emerald-400 font-mono">(Benefit)</span></li>
                  <li>C7: Bluetooth &amp; C8: Webcam <span className="text-emerald-400 font-mono">(Benefit)</span></li>
                </ul>
              </div>

              {/* Col 4: Verified Research Citation */}
              <div>
                <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>RUJUKAN ILMIAH TERVERIFIKASI</span>
                </h4>
                <p className="text-slate-300 font-medium mb-1.5 leading-snug">
                  Jurnal Informatika dan Komputer (JIKO)
                </p>
                <p className="text-slate-400 text-[11px] leading-relaxed mb-1">
                  Vol. 6, No. 2, September 2022, hal. 218–222
                </p>
                <p className="text-slate-400 text-[11px] leading-relaxed mb-2">
                  <b>Penulis:</b> M. Reyhan Firdaus &amp; Nia Nuraeni
                </p>
                <p className="text-slate-500 text-[10px] font-mono">
                  e-ISSN: 2477-3964 | p-ISSN: 2477-4413
                </p>
              </div>
            </div>

            {/* Bottom Bar: Copyright & Method Notice */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px] text-center sm:text-left">
              <div>
                © 2026 LaptopPro · Power Your Potential. Decision Support System Powered by Simple Additive Weighting (SAW).
              </div>
              <div className="flex items-center gap-1.5 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>100% Kalkulasi Terbuka &amp; Transparan</span>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
