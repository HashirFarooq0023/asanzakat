import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Laws of Zakat — AsanZakat Pakistan Guide",
  description:
    "Complete, plain-English guide to Zakat rules for Pakistani households: Nisab, Hawl, 18K–24K gold jewelry, silver, committees, prize bonds, business stock, debts, recipients, and worked PKR examples.",
};

const QUICK_TOPICS = [
  { id: "basics", label: "Basics & Nisab" },
  { id: "cash-gold", label: "Cash, Gold & Silver" },
  { id: "pakistani-cases", label: "Committees, Bonds & Business" },
  { id: "debts-exempt", label: "Debts & Exemptions" },
  { id: "recipients", label: "Who Can Receive Zakat" },
  { id: "examples", label: "Worked PKR Examples" },
];

export default function LawsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-wider font-semibold text-[#0F5132]">
          Educational Guide
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1917] tracking-tight">
          Complete Laws of Zakat — In Simple English
        </h1>
        <p className="text-base sm:text-lg text-[#78716C] leading-relaxed">
          Everything an ordinary Pakistani household needs to know to calculate
          Zakat accurately. This guide follows the commonly practiced Hanafi
          methodology in Pakistan while noting where recognized Islamic schools
          of jurisprudence differ.
        </p>

        {/* Jump Links */}
        <nav
          aria-label="Guide sections"
          className="flex flex-wrap gap-2 pt-2"
        >
          {QUICK_TOPICS.map((topic) => (
            <a
              key={topic.id}
              href={`#${topic.id}`}
              className="px-3.5 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-xs sm:text-sm font-medium text-[#0F5132] hover:bg-[#FAF8F5] transition-colors"
            >
              {topic.label}
            </a>
          ))}
        </nav>
      </header>

      {/* Section 1–6: Basics, Nisab, 2.5%, Hawl */}
      <section
        id="basics"
        className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-5 sm:p-8 space-y-6"
      >
        <h2 className="text-2xl font-bold text-[#1C1917] border-b border-[#E6E1D6] pb-3">
          1. Zakat Fundamentals &amp; Nisab
        </h2>

        <div className="space-y-4 text-base text-[#1C1917] leading-relaxed">
          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              1. What is Zakat?
            </h3>
            <p className="text-[#78716C] mt-1">
              Zakat is one of the five pillars of Islam. It is an obligatory
              yearly charity of 2.5% paid by eligible Muslims on qualifying
              savings, gold, silver, and business wealth to purify their wealth
              and support those in need.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              2. Who must pay Zakat?
            </h3>
            <p className="text-[#78716C] mt-1">
              Every sane, adult Muslim whose net qualifying wealth equals or
              exceeds the Nisab threshold and has been held for one complete
              Islamic lunar year (Hawl). Husband and wife calculate their own
              wealth separately.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              3. What is Nisab?
            </h3>
            <p className="text-[#78716C] mt-1">
              Nisab is the minimum amount of net wealth a Muslim must own before
              Zakat becomes obligatory. If your net qualifying wealth is below
              Nisab, no Zakat is due from you.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              4. Gold Nisab vs. Silver Nisab
            </h3>
            <p className="text-[#78716C] mt-1">
              There are two classical Nisab thresholds:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1.5 text-sm sm:text-base text-[#1C1917]">
              <li>
                <strong>Silver Nisab:</strong> 52.5 Tola (approx. 612.35 grams)
                of silver. In the Hanafi method, this is commonly recommended
                when you own mixed wealth (such as cash + gold, or cash alone)
                because it is lower and benefits more poor households.
              </li>
              <li>
                <strong>Gold Nisab:</strong> 7.5 Tola (approx. 87.48 grams) of
                24K gold. Used if you only own gold, or if you follow scholarly
                opinions that apply the gold threshold.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              5. The 2.5% Calculation
            </h3>
            <p className="text-[#78716C] mt-1">
              Once your net wealth meets or exceeds Nisab and completes one
              lunar year, Zakat is <strong>2.5%</strong> (1/40th) of your total
              net zakatable wealth: <code className="text-[#1C1917]">Net Wealth × 0.025</code>.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              6. The One-Year Islamic Lunar Rule (Hawl)
            </h3>
            <p className="text-[#78716C] mt-1">
              You pick one consistent Islamic lunar date each year (such as 1st
              Ramadan). If your wealth was at or above Nisab at the start of the
              lunar year and is at or above Nisab on your annual Zakat date,
              you pay 2.5% on your total qualifying balance on that date—you do
              not need to track every individual rupee added during the year.
            </p>
          </div>
        </div>
      </section>

      {/* Section 7–10: Cash, Gold Jewelry, Gold Purities, Silver */}
      <section
        id="cash-gold"
        className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-5 sm:p-8 space-y-6"
      >
        <h2 className="text-2xl font-bold text-[#1C1917] border-b border-[#E6E1D6] pb-3">
          2. Cash, Bank Accounts, Gold &amp; Silver
        </h2>

        <div className="space-y-4 text-base leading-relaxed">
          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              7. Zakat on Cash &amp; Bank Accounts
            </h3>
            <p className="text-[#78716C] mt-1">
              All cash at home, savings accounts, current accounts, mobile
              wallets (JazzCash, Easypaisa, etc.), and foreign currency (USD,
              SAR, AED, GBP, EUR) are 100% zakatable at their PKR value on your
              Zakat date.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              8. Zakat on Gold Jewelry
            </h3>
            <p className="text-[#78716C] mt-1">
              Under the <strong>Hanafi school</strong> (default in Pakistan),
              all gold and silver jewelry is zakatable—even if worn regularly for
              personal use. Note that other recognized schools (Shafi&apos;i,
              Maliki, Hanbali) have scholarly opinions that exempt ordinary
              personal-use jewelry worn regularly.
            </p>
          </div>

          {/* Special Gold Section */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#FAF8F5] border border-[#B08D57]/50 space-y-3">
            <h3 className="font-bold text-lg text-[#1C1917]">
              9. Zakat on 18K, 20K, 21K, 22K, 23K &amp; 24K Gold
            </h3>
            <p className="text-sm text-[#78716C]">
              Pakistani jewelry is usually 22K or 21K, not 24K pure gold. You
              must value each piece according to its actual gold purity—never
              value 22K jewelry as 24K gold. Only weigh the gold itself (exclude
              stones, beads, and pearls).
            </p>
            <div className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-lg p-3.5 text-sm space-y-1.5">
              <p className="font-semibold text-[#0F5132]">
                Example: 1 Tola of 22K Gold (at 24K rate PKR 33,082 / gram)
              </p>
              <p className="text-[#1C1917]">
                1. Convert to grams: <code className="font-semibold">1 × 11.6638 = 11.6638 g</code>
              </p>
              <p className="text-[#1C1917]">
                2. Multiply by 24K rate per gram: <code className="font-semibold">11.6638 × 33,082 = PKR 385,862</code>
              </p>
              <p className="text-[#1C1917]">
                3. Apply 22K purity (22/24): <code className="font-semibold">385,862 × (22 / 24) = PKR 353,707</code>
              </p>
              <p className="text-[#0F5132] font-semibold">
                4. Zakat (2.5%): PKR 8,843
              </p>
            </div>
            <p className="text-xs text-[#78716C]">
              If you do not know the exact weight, you can use an approximate
              estimate (such as &ldquo;approx. 1 tola&rdquo;) for an initial
              calculation, and verify the exact net gold weight with a trusted
              jeweler when possible.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              10. Zakat on Silver
            </h3>
            <p className="text-[#78716C] mt-1">
              Silver jewelry, coins, bars, and silver household utensils are
              zakatable at their current market silver value under the Hanafi
              method. Items made of steel, brass, or glass are not zakatable.
            </p>
          </div>
        </div>
      </section>

      {/* Section 11–15: Prize Bonds, Committees, Loans Given, Business, Shares */}
      <section
        id="pakistani-cases"
        className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-5 sm:p-8 space-y-5"
      >
        <h2 className="text-2xl font-bold text-[#1C1917] border-b border-[#E6E1D6] pb-3">
          3. Prize Bonds, Committees (BC), Loans &amp; Business
        </h2>

        <div className="space-y-4 text-base leading-relaxed">
          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              11. Zakat on Prize Bonds
            </h3>
            <p className="text-[#78716C] mt-1">
              The face value of prize bonds you own is treated like cash and is
              100% zakatable.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              12. Zakat on Committee (BC) Money
            </h3>
            <p className="text-[#78716C] mt-1">
              If you have not yet received your committee payout, include the
              total installments you have already paid in so far. Do not count
              future installments you have not paid yet. If you already received
              your payout, only count whatever cash remains in your hands or
              bank on your Zakat date (do not count it twice).
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              13. Zakat on Money Lent to Others
            </h3>
            <p className="text-[#78716C] mt-1">
              If you lent money to someone and reasonably expect to get it back,
              include it in your zakatable wealth. If the loan is doubtful or
              you do not expect to recover it, you may exclude it from immediate
              Zakat (consult a scholar if you later recover a long-overdue
              debt).
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              14. Zakat on Business Stock
            </h3>
            <p className="text-[#78716C] mt-1">
              Shopkeepers and traders include the current selling/market value
              of goods kept for sale on their Zakat date. Fixed assets used to
              run the business (shop building, shelves, computers, machinery,
              delivery vehicles) are exempt.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              15. Zakat on Shares &amp; Mutual Funds
            </h3>
            <p className="text-[#78716C] mt-1">
              Shares bought for active trading/resale and liquid Islamic cash
              funds are zakatable at 100% of their current market value. For
              long-term dividend shares, scholars permit calculating Zakat on
              the company&apos;s underlying zakatable current assets if you have
              the audited breakdown, or using market value as a conservative
              default.
            </p>
          </div>
        </div>
      </section>

      {/* Section 16–17: Debts & Exemptions */}
      <section
        id="debts-exempt"
        className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-5 sm:p-8 space-y-5"
      >
        <h2 className="text-2xl font-bold text-[#1C1917] border-b border-[#E6E1D6] pb-3">
          4. Debts &amp; Exempt Personal Items
        </h2>

        <div className="space-y-4 text-base leading-relaxed">
          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              16. Debts &amp; Loans You Owe
            </h3>
            <p className="text-[#78716C] mt-1">
              You may deduct immediate liabilities currently due on your Zakat
              date: unpaid utility bills, rent due, borrowed money payable on
              demand, and the current installment(s) due on a loan. Do not
              deduct the entire 10–20 year balance of a long-term home or car
              loan.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              17. Things Exempt from Zakat
            </h3>
            <p className="text-[#78716C] mt-1">
              Personal-use items are exempt: the home you live in, personal
              cars/motorcycles, clothing, furniture, phones, laptops, kitchen
              appliances, and tools or machinery used for your work.
            </p>
          </div>
        </div>
      </section>

      {/* Section 18–19: Recipients */}
      <section
        id="recipients"
        className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-5 sm:p-8 space-y-5"
      >
        <h2 className="text-2xl font-bold text-[#1C1917] border-b border-[#E6E1D6] pb-3">
          5. Who Can &amp; Cannot Receive Zakat
        </h2>

        <div className="space-y-4 text-base leading-relaxed">
          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              18. The Eight Eligible Categories (Surah At-Tawbah 9:60)
            </h3>
            <ol className="list-decimal pl-5 mt-2 space-y-1.5 text-sm sm:text-base text-[#1C1917]">
              <li>
                <strong>Al-Fuqara (The Poor):</strong> People who do not have
                enough to meet basic needs.
              </li>
              <li>
                <strong>Al-Masakin (The Needy):</strong> People in hardship
                whose income falls short of their needs.
              </li>
              <li>
                <strong>Amileen (Zakat Administrators):</strong> Those appointed
                to collect and distribute Zakat.
              </li>
              <li>
                <strong>Mu&apos;allafatul Quloob:</strong> Those whose hearts
                are to be reconciled (subject to scholarly context).
              </li>
              <li>
                <strong>Ar-Riqab:</strong> Freeing those in bondage/captivity.
              </li>
              <li>
                <strong>Al-Gharimin (Those in Debt):</strong> People overwhelmed
                by genuine debt who cannot repay it.
              </li>
              <li>
                <strong>Fi Sabilillah:</strong> In the path of Allah.
              </li>
              <li>
                <strong>Ibnus-Sabil (Stranded Travelers):</strong> Travelers cut
                off from their resources.
              </li>
            </ol>
          </div>

          <div>
            <h3 className="font-bold text-lg text-[#0F5132]">
              19. Who Cannot Receive Your Zakat
            </h3>
            <ul className="list-disc pl-5 mt-2 space-y-1.5 text-sm sm:text-base text-[#78716C]">
              <li>
                <strong className="text-[#1C1917]">
                  Direct Ascendants &amp; Descendants:
                </strong>{" "}
                Your parents, grandparents, children, and grandchildren.
              </li>
              <li>
                <strong className="text-[#1C1917]">Your Spouse:</strong>{" "}
                Husband and wife cannot give Zakat to each other (though some
                scholars differ on a wife giving to a poor husband, the Hanafi
                ruling prohibits both).
              </li>
              <li>
                <strong className="text-[#1C1917]">
                  Sayyid / Hashmi Lineage:
                </strong>{" "}
                Under traditional Hanafi and majority rulings, Zakat is not
                given to descendants of the Prophet&apos;s (ﷺ) family (Banu
                Hashim / Sayyids), though voluntary charity (Sadaqah) and gifts
                may be given to them.
              </li>
              <li>
                <strong className="text-[#1C1917]">
                  Wealthy Individuals &amp; Construction:
                </strong>{" "}
                Anyone who themselves owns Nisab, or building mosques/roads
                directly (Zakat requires transferring ownership, <em>Tamleek</em>,
                to an eligible recipient).
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 20: 4 Practical Pakistani Household Examples */}
      <section
        id="examples"
        className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-5 sm:p-8 space-y-6"
      >
        <h2 className="text-2xl font-bold text-[#1C1917] border-b border-[#E6E1D6] pb-3">
          6. Practical Pakistani Household Examples (PKR)
        </h2>

        <div className="grid grid-cols-1 gap-4">
          {/* Example 1 */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#FAF8F5] border border-[#E6E1D6] space-y-2">
            <h3 className="font-bold text-[#0F5132] text-base">
              Example 1: Cash &amp; Bank Savings
            </h3>
            <p className="text-sm text-[#78716C]">
              Bilal has PKR 150,000 cash at home and PKR 450,000 in his bank
              savings account. No gold or debts. Silver Nisab is PKR 251,063.
            </p>
            <div className="text-sm text-[#1C1917] space-y-1 pt-1">
              <p>Total Wealth: 150,000 + 450,000 = <strong>PKR 600,000</strong></p>
              <p>Above Silver Nisab? <strong>Yes</strong></p>
              <p className="text-[#0F5132] font-bold">
                Zakat (2.5%): 600,000 × 0.025 = PKR 15,000
              </p>
            </div>
          </div>

          {/* Example 2 */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#FAF8F5] border border-[#E6E1D6] space-y-2">
            <h3 className="font-bold text-[#0F5132] text-base">
              Example 2: 22K Jewelry, 24K Gold Biscuit &amp; Cash
            </h3>
            <p className="text-sm text-[#78716C]">
              Ayesha owns 2 tola of 22K gold bangles, 0.5 tola 24K gold biscuit,
              and PKR 100,000 cash (using 24K rate PKR 33,082 / g).
            </p>
            <div className="text-sm text-[#1C1917] space-y-1 pt-1">
              <p>22K Bangles: 2 × 11.6638 × 33,082 × (22/24) = <strong>PKR 707,413</strong></p>
              <p>24K Biscuit: 0.5 × 11.6638 × 33,082 = <strong>PKR 192,931</strong></p>
              <p>Cash: <strong>PKR 100,000</strong></p>
              <p>Total Wealth: <strong>PKR 1,000,344</strong></p>
              <p className="text-[#0F5132] font-bold">
                Zakat (2.5%): 1,000,344 × 0.025 = PKR 25,009
              </p>
            </div>
          </div>

          {/* Example 3 */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#FAF8F5] border border-[#E6E1D6] space-y-2">
            <h3 className="font-bold text-[#0F5132] text-base">
              Example 3: Mixed Wealth with Eligible Immediate Debts
            </h3>
            <p className="text-sm text-[#78716C]">
              Tariq owns a small shop with PKR 400,000 stock for sale, PKR
              200,000 in his bank, and PKR 80,000 in unpaid supplier bills &amp;
              electricity bill due now.
            </p>
            <div className="text-sm text-[#1C1917] space-y-1 pt-1">
              <p>Total Assets: 400,000 + 200,000 = <strong>PKR 600,000</strong></p>
              <p>Less Eligible Debts: <strong>− PKR 80,000</strong></p>
              <p>Net Zakatable Wealth: <strong>PKR 520,000</strong> (above Silver Nisab)</p>
              <p className="text-[#0F5132] font-bold">
                Zakat (2.5%): 520,000 × 0.025 = PKR 13,000
              </p>
            </div>
          </div>

          {/* Example 4 */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#FAF8F5] border border-[#E6E1D6] space-y-2">
            <h3 className="font-bold text-[#0F5132] text-base">
              Example 4: Household Below Nisab
            </h3>
            <p className="text-sm text-[#78716C]">
              Sana has PKR 120,000 in savings and no gold or silver. Silver
              Nisab is PKR 251,063.
            </p>
            <div className="text-sm text-[#1C1917] space-y-1 pt-1">
              <p>Net Wealth: <strong>PKR 120,000</strong></p>
              <p>Below Silver Nisab (PKR 251,063)</p>
              <p className="text-[#1C1917] font-bold">
                Zakat Payable: PKR 0 (Not obligatory below Nisab)
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2">
          <Link
            href="/calculator"
            className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-lg bg-[#0F5132] text-[#FFFFFF] font-semibold text-base hover:bg-[#0B3D25] transition-colors"
          >
            Open Zakat Calculator
          </Link>
        </div>
      </section>
    </div>
  );
}
