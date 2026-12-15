"use client";

import { useEffect, useState } from "react";
import type { ZakatCalculationResult, ZakatCalculatorState } from "@/types/zakat";
import { formatPKR, formatWeight } from "@/lib/validation";

interface PrintSummaryProps {
  state: ZakatCalculatorState;
  result: ZakatCalculationResult;
  onClearAll: () => void;
}

export default function PrintSummary({
  state,
  result,
  onClearAll,
}: PrintSummaryProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [todayFormatted, setTodayFormatted] = useState("");

  useEffect(() => {
    setTodayFormatted(
      new Date().toLocaleDateString("en-PK", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    );
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const approxTag = result.hasApproximateWeights ? " (includes approx.)" : "";

  const rows = [
    { label: "Cash & Bank Accounts", amount: result.cashAndBankTotal },
    { label: "Foreign Currency (PKR)", amount: result.foreignCurrencyTotal },
    {
      label: "Prize Bonds, Committee & Recoverable Loans",
      amount: result.prizeBondsAndReceivablesTotal,
    },
    {
      label: `Gold (${formatWeight(result.goldTotalGrams)}g total)${approxTag}`,
      amount: result.goldTotal,
    },
    {
      label: `Silver (${formatWeight(result.silverTotalGrams)}g total)`,
      amount: result.silverTotal,
    },
    { label: "Business Stock for Sale", amount: result.businessTotal },
    { label: "Shares & Mutual Funds", amount: result.investmentTotal },
  ];

  return (
    <section
      id="zakat-final-summary"
      aria-label="Final Zakat Summary Sheet"
      className="print-summary-container scroll-mt-24 bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-5 sm:p-8 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#E6E1D6] pb-4">
        <div>
          <p className="text-xs uppercase tracking-wider font-semibold text-[#0F5132]">
            AsanZakat — Official Summary Sheet
          </p>
          <h2 className="text-2xl font-bold text-[#1C1917] mt-1">
            Yearly Zakat Summary
          </h2>
          <p className="text-sm text-[#78716C] mt-0.5">
            Calculated on {todayFormatted} ·{" "}
            {state.basicInfo.calculatingFor === "self"
              ? "For Myself"
              : "For Someone Else"}
            {state.basicInfo.preferredZakatDate
              ? ` · Zakat Date: ${state.basicInfo.preferredZakatDate}`
              : ""}
          </p>
        </div>

        <div className="no-print flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="min-h-[44px] px-4 py-2 rounded-lg bg-[#0F5132] text-[#FFFFFF] text-sm font-semibold hover:bg-[#0B3D25] transition-colors cursor-pointer"
          >
            Print / Save as PDF
          </button>

          {!confirmClear ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="min-h-[44px] px-4 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-sm font-medium text-[#78716C] hover:text-red-700 transition-colors cursor-pointer"
            >
              Clear &amp; Start Over
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-[#FAF8F5] border border-red-300 rounded-lg px-3 py-1.5">
              <span className="text-xs font-medium text-[#1C1917]">
                Clear all entries?
              </span>
              <button
                type="button"
                onClick={() => {
                  setConfirmClear(false);
                  onClearAll();
                }}
                className="px-2.5 py-1 rounded bg-red-700 text-[#FFFFFF] text-xs font-semibold cursor-pointer"
              >
                Yes, Clear
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="px-2.5 py-1 rounded border border-[#E6E1D6] bg-[#FFFFFF] text-xs font-medium text-[#1C1917] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Assumptions & Rates Used */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs bg-[#FAF8F5] border border-[#E6E1D6] rounded-lg p-3.5">
        <div>
          <span className="block text-[#78716C]">Calculation Method</span>
          <span className="font-semibold text-[#1C1917]">
            Hanafi (Default Pakistan)
          </span>
        </div>
        <div>
          <span className="block text-[#78716C]">Selected Nisab</span>
          <span className="font-semibold text-[#1C1917]">
            {state.basicInfo.nisabMethod === "gold"
              ? "Gold Nisab (7.5 Tola)"
              : "Silver Nisab (52.5 Tola)"}
          </span>
        </div>
        <div>
          <span className="block text-[#78716C]">24K Gold Rate Used</span>
          <span className="font-semibold text-[#1C1917]">
            {formatPKR(state.rates.gold24kPerGram)} / g ({formatPKR(state.rates.gold24kPerTola)} / tola)
          </span>
        </div>
        <div>
          <span className="block text-[#78716C]">Silver Rate Used</span>
          <span className="font-semibold text-[#1C1917]">
            {formatPKR(state.rates.silverPerGram)} / g ({formatPKR(state.rates.silverPerTola)} / tola)
          </span>
        </div>
      </div>

      {/* Asset Breakdown */}
      <div className="overflow-hidden border border-[#E6E1D6] rounded-xl">
        <div className="divide-y divide-[#E6E1D6]">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4 px-4 py-3 text-sm bg-[#FFFFFF]"
            >
              <span className="text-[#1C1917]">{row.label}</span>
              <span className="font-semibold text-[#1C1917] shrink-0">
                {formatPKR(row.amount)}
              </span>
            </div>
          ))}

          <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm bg-[#FAF8F5] font-semibold">
            <span className="text-[#1C1917]">Total Zakatable Wealth</span>
            <span className="text-[#1C1917] shrink-0">
              {formatPKR(result.totalZakatableWealth)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm bg-[#FFFFFF]">
            <span className="text-[#78716C]">
              Less: Eligible Immediate Debts
            </span>
            <span className="font-semibold text-[#78716C] shrink-0">
              − {formatPKR(result.eligibleDebtsTotal)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 px-4 py-3.5 text-base bg-[#FAF8F5] font-bold">
            <span className="text-[#1C1917]">Net Zakatable Wealth</span>
            <span className="text-[#1C1917] shrink-0">
              {formatPKR(result.netZakatableWealth)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm bg-[#FFFFFF]">
            <span className="text-[#78716C]">
              Minimum Limit ({state.basicInfo.nisabMethod === "gold" ? "Gold Nisab" : "Silver Nisab"})
            </span>
            <span className="font-semibold text-[#1C1917] shrink-0">
              {formatPKR(result.selectedNisabPKR)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm bg-[#FFFFFF]">
            <span className="text-[#78716C]">Owned for One Full Islamic Year</span>
            <span className="font-semibold text-[#1C1917] shrink-0">
              {result.meetsHawl ? "Yes / Estimated" : "Not Yet Completed"}
            </span>
          </div>
        </div>
      </div>

      {/* Final Zakat Result Box */}
      <div className="print-highlight-zakat rounded-xl border-2 border-[#0F5132] bg-[#0F5132]/5 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-[#0F5132]">
              {result.hasApproximateWeights
                ? "Estimated Yearly Zakat Payable (2.5%)"
                : "Total Yearly Zakat Payable (2.5%)"}
            </p>
            <p className="text-3xl sm:text-4xl font-bold text-[#0F5132] mt-1">
              {formatPKR(result.zakatPayable)}
            </p>
          </div>

          <div className="text-sm text-[#1C1917] sm:max-w-xs">
            {result.isEligibleForZakat ? (
              <p>
                Your net zakatable wealth meets the selected Nisab threshold.
                Zakat is calculated at <strong>2.5%</strong> of{" "}
                {formatPKR(result.netZakatableWealth)}.
              </p>
            ) : (
              <p className="text-[#1C1917] font-medium">
                {result.ineligibilityReason}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Disclaimers */}
      <div className="space-y-2 text-xs text-[#78716C] leading-relaxed">
        {result.hasApproximateWeights && (
          <p className="p-3 rounded-lg bg-[#FAF8F5] border border-[#B08D57]/50 text-[#1C1917]">
            <strong>Approximate Gold/Silver Weight Notice:</strong> Your Zakat
            estimate includes approximate gold or silver weights. For a more
            accurate result, verify the actual net gold weight and purity with a
            trusted jeweler.
          </p>
        )}

        {result.excludedDoubtfulLoans > 0 && (
          <p>
            Note: {formatPKR(result.excludedDoubtfulLoans)} in doubtful or
            uncertain loans given to others was excluded from your immediate
            zakatable wealth.
          </p>
        )}

        <p>
          This summary follows the commonly practiced Hanafi methodology in
          Pakistan. Recognized Islamic schools have scholarly differences on
          certain items (such as personal-use jewelry and long-term debts).
          Consult a qualified Islamic scholar for complex cases.
        </p>
      </div>
    </section>
  );
}
