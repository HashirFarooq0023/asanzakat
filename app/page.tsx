import Link from "next/link";
import DateBanner from "@/components/DateBanner";
import DailyReminder from "@/components/DailyReminder";

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Hero with deep emerald & antique-gold Islamic geometric centerpiece */}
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
            Simple, Accurate &amp; Trustworthy Zakat Calculation for Pakistan
          </h1>
          <p className="text-base sm:text-lg text-[#E6E1D6] max-w-2xl leading-relaxed">
            Understand your Zakat obligations in plain language and calculate your
            yearly Zakat for cash, bank accounts, gold jewelry (18K–24K in tola
            or grams), silver, committees (BC), prize bonds, business stock, and
            eligible debts.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/calculator"
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-lg bg-[#B08D57] text-[#FFFFFF] font-semibold text-base hover:bg-[#9C7A47] active:scale-[0.98] transition-all text-center shadow-md shadow-black/15"
            >
              Calculate My Zakat
            </Link>
            <Link
              href="/laws"
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-lg border border-[#E5C585]/45 bg-[#FFFFFF]/10 text-[#FFFFFF] font-semibold text-base hover:bg-[#FFFFFF]/20 active:scale-[0.98] transition-all text-center backdrop-blur-sm"
            >
              Read Zakat Laws
            </Link>
          </div>
        </div>
      </section>

      {/* Dynamic Hijri & Gregorian Date */}
      <div className="animate-fade-up-delay-1">
        <DateBanner />
      </div>

      {/* Daily Quran & Hadith Reminders */}
      <div className="animate-fade-up-delay-2">
        <DailyReminder />
      </div>

      {/* Household-friendly highlights */}
      <section
        aria-label="Designed for Pakistani Households"
        className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-5 sm:p-8"
      >
        <h2 className="text-xl font-bold text-[#1C1917]">
          Built for Real Household Situations
        </h2>
        <p className="text-sm sm:text-base text-[#78716C] mt-1.5">
          No accounting background required. Every step explains what to include
          and what to leave out.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <div className="editorial-card p-4 rounded-lg bg-[#FAF8F5] border border-[#E6E1D6]">
            <h3 className="font-semibold text-[#1C1917] text-base">
              Approximate Gold Weights Welcome
            </h3>
            <p className="text-sm text-[#78716C] mt-1 leading-relaxed">
              Do not know the exact gram weight of your bangles or necklace?
              Pick quick estimates like Half Tola or One Tola and select 18K,
              21K, 22K, 23K, or 24K purity.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E6E1D6]">
            <h3 className="font-semibold text-[#1C1917] text-base">
              Clear Hanafi Default &amp; Transparency
            </h3>
            <p className="text-sm text-[#78716C] mt-1 leading-relaxed">
              Uses the commonly followed Hanafi rules in Pakistan by default
              (including personal gold and silver jewelry and Silver Nisab) while
              explaining where scholarly opinions differ.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E6E1D6]">
            <h3 className="font-semibold text-[#1C1917] text-base">
              Committees (BC), Prize Bonds &amp; Loans
            </h3>
            <p className="text-sm text-[#78716C] mt-1 leading-relaxed">
              Clear guidance on how to treat committee installments, prize
              bonds, money lent to relatives, and which immediate bills can be
              deducted.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E6E1D6]">
            <h3 className="font-semibold text-[#1C1917] text-base">
              Private &amp; Printable Summary
            </h3>
            <p className="text-sm text-[#78716C] mt-1 leading-relaxed">
              Your entries save automatically on your own device and can be
              printed or saved as a clean A4 PDF summary sheet.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
