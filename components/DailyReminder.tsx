"use client";

import { useEffect, useState } from "react";
import {
  QURAN_REMINDERS,
  getReminderPair,
} from "@/data/islamicReminders";
import { getDailyReminderIndex } from "@/lib/dateUtils";
import { useLanguage } from "./LanguageProvider";

export default function DailyReminder() {
  const [index, setIndex] = useState<number>(0);
  const { t } = useLanguage();

  useEffect(() => {
    setIndex(getDailyReminderIndex(QURAN_REMINDERS.length, new Date()));
  }, []);

  const { quran, hadith } = getReminderPair(index);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % QURAN_REMINDERS.length);
  };

  return (
    <div className="space-y-6">
      {/* Quran Verse of the Day */}
      <section
        key={`q-${quran.id}`}
        aria-label="Quran Verse of the Day"
        className="editorial-card animate-soft-fade bg-[#FFFFFF]/95 backdrop-blur-sm border border-[#E2DACB] border-t-4 border-t-[#0F5132] rounded-xl p-5 sm:p-8 shadow-sm"
      >
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="text-xs uppercase tracking-wider font-semibold text-[#0F5132]">
            {t.quranTitle}
          </span>
          <span className="text-xs font-medium text-[#78716C]">
            {quran.surah} ({quran.verseNumber})
          </span>
        </div>

        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-2xl sm:text-3xl md:text-[32px] leading-[2] text-right text-[#1C1917] py-3 border-b border-[#E6E1D6]/70"
        >
          {quran.arabic}
        </p>

        <p className="text-base sm:text-lg text-[#1C1917] leading-relaxed mt-4">
          &ldquo;{quran.translation}&rdquo;
        </p>
        <p className="text-sm text-[#78716C] mt-2 font-medium">
          — {quran.surah}, Verse {quran.verseNumber}
        </p>
      </section>

      {/* Hadith of the Day */}
      <section
        key={`h-${hadith.id}`}
        aria-label="Hadith of the Day"
        className="editorial-card animate-soft-fade bg-[#FFFFFF]/95 backdrop-blur-sm border border-[#E2DACB] border-t-4 border-t-[#B08D57] rounded-xl p-5 sm:p-8 shadow-sm"
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs uppercase tracking-wider font-semibold text-[#B08D57]">
            {t.hadithTitle}
          </span>
          <span className="text-xs font-medium text-[#78716C]">
            {hadith.reference}
          </span>
        </div>

        <blockquote className="text-base sm:text-lg text-[#1C1917] leading-relaxed">
          &ldquo;{hadith.text}&rdquo;
        </blockquote>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#E6E1D6]/70">
          <p className="text-sm text-[#78716C]">
            Narrated by <span className="font-medium text-[#1C1917]">{hadith.narrator}</span>{" "}
            · {hadith.reference}
          </p>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-sm font-medium text-[#0F5132] hover:bg-[#E6E1D6]/40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.anotherReminderBtn}
          </button>
        </div>
      </section>
    </div>
  );
}
