import Link from "next/link";

export default function Footer() {
  return (
    <footer className="no-print border-t border-[#E6E1D6] bg-[#FFFFFF] mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-24 lg:py-10">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="max-w-lg">
            <p className="font-semibold text-[#1C1917] text-base">
              AsanZakat — Simple Zakat Calculator for Pakistan
            </p>
            <p className="text-sm text-[#78716C] mt-1.5 leading-relaxed">
              Calculations follow the commonly practiced Hanafi methodology in
              Pakistan by default. Recognized Islamic schools of jurisprudence
              have scholarly differences on certain matters (such as personal-use
              jewelry and long-term debts). For complex personal, business, or
              inheritance situations, please consult a qualified Islamic scholar.
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm shrink-0">
            <Link
              href="/"
              className="text-[#0F5132] hover:underline font-medium py-0.5"
            >
              Home &amp; Daily Reminder
            </Link>
            <Link
              href="/calculator"
              className="text-[#0F5132] hover:underline font-medium py-0.5"
            >
              Zakat Calculator
            </Link>
            <Link
              href="/laws"
              className="text-[#0F5132] hover:underline font-medium py-0.5"
            >
              Laws of Zakat
            </Link>
          </div>
        </div>

        <div className="border-t border-[#E6E1D6] mt-6 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#78716C]">
          <p>
            All data stays privately on your device (saved automatically in your
            browser). No account or login required.
          </p>
          <p>AsanZakat</p>
        </div>
      </div>
    </footer>
  );
}
