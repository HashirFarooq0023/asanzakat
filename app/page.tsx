import DateBanner from "@/components/DateBanner";
import DailyReminder from "@/components/DailyReminder";
import HomeHero from "@/components/HomeHero";

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <HomeHero />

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
