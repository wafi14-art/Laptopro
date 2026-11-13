"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Laptop,
  Scale,
  BookOpen,
  SlidersHorizontal,
  Database,
  ArrowRight,
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  const isHome = pathname === "/";
  const isResults = pathname === "/hasil";
  const isAbout = pathname === "/tentang";

  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-50">
      {/* 1. Top Informational Bar (Dark Navy) */}
      <div className="bg-[#0a1128] text-slate-300 text-[11px] py-1.5 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              Sistem Pendukung Keputusan Pemilihan Laptop (Metode SAW)
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <span>Riset: Jurnal Informatika &amp; Komputer (JIKO 2022)</span>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <span className="hidden sm:inline">15 Alternatif Terverifikasi</span>
          </div>
        </div>
      </div>

      {/* 2. Main Header Bar (Clean White) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo - LaptopPro */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-sm group-hover:bg-blue-700 transition-colors">
              <Laptop className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight text-slate-900 leading-none">
                Laptop<span className="text-blue-600">Pro</span>
              </span>
              <span className="text-[10px] tracking-wider text-slate-500 uppercase font-semibold mt-0.5">
                Power Your Potential
              </span>
            </div>
          </Link>

          {/* Clean Functional Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 text-xs font-semibold uppercase tracking-wider text-slate-700">
            <Link
              href="/"
              className={`px-3 py-2 rounded-md hover:text-blue-600 transition-colors ${
                isHome ? "text-blue-600 font-bold bg-blue-50" : ""
              }`}
            >
              HOME
            </Link>
            <a
              href="/#preferensi"
              className="px-3 py-2 rounded-md hover:text-blue-600 transition-colors"
            >
              KONFIGURASI PREFERENSI
            </a>
            <Link
              href="/hasil"
              className={`px-3 py-2 rounded-md hover:text-blue-600 transition-colors ${
                isResults ? "text-blue-600 font-bold bg-blue-50" : ""
              }`}
            >
              HASIL REKOMENDASI
            </Link>
            <a
              href="/#katalog"
              className="px-3 py-2 rounded-md hover:text-blue-600 transition-colors"
            >
              DATA LAPTOP
            </a>
            <Link
              href="/tentang"
              className={`px-3 py-2 rounded-md hover:text-blue-600 transition-colors ${
                isAbout ? "text-blue-600 font-bold bg-blue-50" : ""
              }`}
            >
              METODOLOGI SAW
            </Link>
          </nav>

          {/* Quick Action Button */}
          <div className="flex items-center gap-3">
            <a
              href="/#preferensi"
              className="btn-primary text-xs px-4 py-2 font-bold flex items-center gap-2 shadow-xs"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Mulai Analisis SAW</span>
            </a>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="md:hidden flex items-center justify-between gap-1 overflow-x-auto pt-3 mt-3 border-t border-slate-100 text-[11px] font-semibold text-slate-600">
          <Link href="/" className={`px-2 py-1 rounded whitespace-nowrap ${isHome ? "text-blue-600 font-bold" : ""}`}>
            HOME
          </Link>
          <a href="/#preferensi" className="px-2 py-1 rounded whitespace-nowrap">
            PREFERENSI
          </a>
          <Link href="/hasil" className={`px-2 py-1 rounded whitespace-nowrap ${isResults ? "text-blue-600 font-bold" : ""}`}>
            HASIL SAW
          </Link>
          <a href="/#katalog" className="px-2 py-1 rounded whitespace-nowrap">
            DATA LAPTOP
          </a>
          <Link href="/tentang" className={`px-2 py-1 rounded whitespace-nowrap ${isAbout ? "text-blue-600 font-bold" : ""}`}>
            METODOLOGI
          </Link>
        </div>
      </div>
    </header>
  );
}
