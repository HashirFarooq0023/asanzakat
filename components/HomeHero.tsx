"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export default function HomeHero() {
  const { t } = useLanguage();

  return (
    <section className="animate-fade-up relative overflow-hidden rounded-2xl border border-[#0F5132] bg-gradient-to-br from-[#0F5132] via-[#0C442A] to-[#08301D] p-6 sm:p-10 space-y-4 text-[#FFFFFF] shadow-lg shadow-[#0F5132]/15">
      <div
        aria-hidden="true"
        className="islamic-lattice-dark pointer-events-none absolute inset-0 opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#B08D57]/25 blur-3xl"
      />
      <div className="relative space-y-4">
        <div className="flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-[#E5C585]" />
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#E5C585]">
            Bismillahir Rahmanir Rahim
          </p>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#FFFFFF] tracking-tight leading-tight">
          {t.heroTitle}
        </h1>
        <p className="text-base sm:text-lg text-[#E6E1D6] max-w-2xl leading-relaxed">
          {t.heroSubtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link
            href="/calculator"
            className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-lg bg-[#B08D57] text-[#FFFFFF] font-semibold text-base hover:bg-[#9C7A47] active:scale-[0.98] transition-all text-center shadow-md shadow-black/15"
          >
            {t.heroCtaCalc}
          </Link>
          <Link
            href="/laws"
            className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-lg border border-[#E5C585]/45 bg-[#FFFFFF]/10 text-[#FFFFFF] font-semibold text-base hover:bg-[#FFFFFF]/20 active:scale-[0.98] transition-all text-center backdrop-blur-sm"
          >
            {t.heroCtaLaws}
          </Link>
        </div>
      </div>
    </section>
  );
}
