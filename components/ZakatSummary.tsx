"use client";

import type { ZakatCalculationResult, ZakatCalculatorState } from "@/types/zakat";
import { formatPKR } from "@/lib/validation";

interface ZakatSummaryProps {
  state: ZakatCalculatorState;
  result: ZakatCalculationResult;
  onShowFullSummary: () => void;
}

export default function ZakatSummary({
  state,
  result,
  onShowFullSummary,
}: ZakatSummaryProps) {
  return (
    <>
      {/* Desktop & Tablet Live Preview Card */}
      <aside
        aria-label="Live Zakat Preview"
        className="no-print bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-5 space-y-4 lg:sticky lg:top-20"
      >
        <div className="border-b border-[#E6E1D6] pb-3">
          <p className="text-xs uppercase tracking-wider font-semibold text-[#B08D57]">
            Live Preview
          </p>
          <h3 className="text-lg font-bold text-[#1C1917] mt-0.5">
            Your Zakat Estimate
          </h3>
        </div>

        <dl className="space-y-2.5 text-sm">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#78716C]">Cash, Bank &amp; Money Owed</dt>
            <dd className="font-semibold text-[#1C1917] whitespace-nowrap shrink-0">
              {formatPKR(result.cashTotal)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#78716C]">
              Gold{result.hasApproximateWeights ? " (Est.)" : ""}
            </dt>
            <dd className="font-semibold text-[#1C1917] whitespace-nowrap shrink-0">
              {formatPKR(result.goldTotal)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#78716C]">Silver</dt>
            <dd className="font-semibold text-[#1C1917] whitespace-nowrap shrink-0">
              {formatPKR(result.silverTotal)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#78716C]">Business &amp; Investments</dt>
            <dd className="font-semibold text-[#1C1917] whitespace-nowrap shrink-0">
              {formatPKR(result.businessTotal + result.investmentTotal)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#78716C]">Bills &amp; Loans Deducted</dt>
            <dd className="font-semibold text-[#78716C] whitespace-nowrap shrink-0">
              − {formatPKR(result.eligibleDebtsTotal)}
            </dd>
          </div>
        </dl>

        <div className="border-t border-[#E6E1D6] pt-3 space-y-2 text-sm">
          <div className="flex items-center justify-between gap-2 font-bold">
            <span className="text-[#1C1917]">Net Wealth</span>
            <span className="text-[#1C1917] whitespace-nowrap shrink-0">
              {formatPKR(result.netZakatableWealth)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#78716C]">
            <span>
              Selected Nisab ({state.basicInfo.nisabMethod === "gold" ? "Gold" : "Silver"})
            </span>
            <span className="whitespace-nowrap shrink-0">
              {formatPKR(result.selectedNisabPKR)}
            </span>
          </div>

          {/* Animated Nisab Threshold Meter */}
          <div className="pt-1">
            <div className="w-full h-2 rounded-full bg-[#FAF8F5] border border-[#E6E1D6] overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ease-out ${
                  result.meetsNisab ? "bg-[#0F5132]" : "bg-[#B08D57]"
                }`}
                style={{
                  width: `${Math.min(
                    100,
                    result.selectedNisabPKR > 0
                      ? Math.round(
                          (result.netZakatableWealth / result.selectedNisabPKR) *
                            100
                        )
                      : 0
                  )}%`,
                }}
              />
            </div>
            <p className="text-[11px] text-[#78716C] mt-1">
              {result.meetsNisab
                ? "Meets selected Nisab threshold"
                : `${
                    result.selectedNisabPKR > 0
                      ? Math.min(
                          99,
                          Math.round(
                            (result.netZakatableWealth /
                              result.selectedNisabPKR) *
                              100
                          )
                        )
                      : 0
                  }% of Nisab threshold`}
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[#0F5132]/5 border border-[#0F5132]/30 p-4">
          <p className="text-xs font-semibold text-[#0F5132] uppercase tracking-wider">
            {result.hasApproximateWeights
              ? "Estimated Yearly Zakat"
              : "Yearly Zakat (2.5%)"}
          </p>
          <p className="text-2xl font-bold text-[#0F5132] mt-1">
            {formatPKR(result.zakatPayable)}
          </p>
          {!result.isEligibleForZakat && result.ineligibilityReason && (
            <p className="text-xs text-[#78716C] mt-1.5 leading-relaxed">
              {result.ineligibilityReason}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onShowFullSummary}
          className="w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#0F5132] text-[#FFFFFF] text-sm font-semibold hover:bg-[#0B3D25] transition-colors cursor-pointer"
        >
          Calculate My Yearly Zakat
        </button>
      </aside>

      {/* Mobile Sticky Bottom Live Bar */}
      <div className="no-print lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FFFFFF]/95 backdrop-blur-sm border-t border-[#E6E1D6] px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="block text-[11px] font-medium text-[#78716C] truncate">
              {result.hasApproximateWeights
                ? "Est. Yearly Zakat"
                : "Yearly Zakat (2.5%)"}
            </span>
            <span className="text-lg font-bold text-[#0F5132]">
              {formatPKR(result.zakatPayable)}
            </span>
          </div>
          <button
            type="button"
            onClick={onShowFullSummary}
            className="min-h-[44px] px-4 py-2 rounded-lg bg-[#0F5132] text-[#FFFFFF] text-sm font-semibold hover:bg-[#0B3D25] shrink-0 cursor-pointer"
          >
            View Summary
          </button>
        </div>
      </div>
    </>
  );
}
