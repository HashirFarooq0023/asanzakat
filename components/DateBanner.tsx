"use client";

import { useEffect, useState } from "react";
import { getTodayDates, type FormattedDates } from "@/lib/dateUtils";
import { useLanguage } from "./LanguageProvider";

export default function DateBanner() {
  const [dates, setDates] = useState<FormattedDates | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    setDates(getTodayDates(new Date()));
  }, []);

  return (
    <section
      aria-label="Today's Islamic and Gregorian Date"
      className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-4 sm:p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wider font-semibold text-[#B08D57]">
            {t.todaysDate}
          </p>
          {dates ? (
            <>
              <p className="text-lg sm:text-xl font-semibold text-[#1C1917] mt-1">
                {dates.hijri}
              </p>
              <p className="text-sm text-[#78716C] mt-0.5">{dates.gregorian}</p>
            </>
          ) : (
            <div className="mt-1 space-y-1.5">
              <div className="h-6 w-48 bg-[#FAF8F5] rounded animate-pulse" />
              <div className="h-4 w-64 bg-[#FAF8F5] rounded animate-pulse" />
            </div>
          )}
        </div>

        <div className="sm:max-w-xs text-xs text-[#78716C] bg-[#FAF8F5] border border-[#E6E1D6] rounded-lg px-3.5 py-2.5 leading-relaxed">
          Note: Hijri dates are calculated dynamically using the Umm al-Qura
          calendar and may differ from Pakistan&apos;s local moon-sighting
          announcement by one day.
        </div>
      </div>
    </section>
  );
}
