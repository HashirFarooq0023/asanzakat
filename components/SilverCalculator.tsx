"use client";

import type { SilverHoldings } from "@/types/zakat";
import { calculateSilverTotal, tolaToGrams } from "@/lib/zakatCalculator";
import {
  formatPKR,
  formatWeight,
  sanitizeNonNegativeNumber,
} from "@/lib/validation";

const SILVER_QUICK_TOLA = [
  { value: 0.25, label: "¼ Tola" },
  { value: 0.5, label: "½ Tola" },
  { value: 1, label: "1 Tola" },
  { value: 2, label: "2 Tola" },
  { value: 5, label: "5 Tola" },
];

interface SilverCalculatorProps {
  silver: SilverHoldings;
  silverPerGram: number;
  onChange: (updated: SilverHoldings) => void;
}

export default function SilverCalculator({
  silver,
  silverPerGram,
  onChange,
}: SilverCalculatorProps) {
  const totalSilverPKR = calculateSilverTotal(silver, silverPerGram);
  const gramsEquivalent =
    silver.unit === "tola" ? tolaToGrams(silver.weight) : silver.weight;

  const update = (patch: Partial<SilverHoldings>) => {
    onChange({ ...silver, ...patch });
  };

  return (
    <section
      aria-label="Silver You Own"
      className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-4 sm:p-6 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-[#0F5132]">
            Step 4
          </span>
          <h2 className="text-xl font-bold text-[#1C1917] mt-0.5">
            Silver You Own
          </h2>
          <p className="text-sm text-[#78716C] mt-1">
            Total silver jewelry, coins, bars, or household silver utensils you
            own.
          </p>
        </div>

        {silver.ownsSilver && (
          <div className="sm:text-right shrink-0 bg-[#FAF8F5] border border-[#E6E1D6] rounded-lg px-3.5 py-2">
            <span className="block text-xs text-[#78716C]">Silver Value</span>
            <span className="text-lg font-bold text-[#0F5132]">
              {formatPKR(totalSilverPKR)}
            </span>
          </div>
        )}
      </div>

      {/* Yes / No */}
      <div className="space-y-2">
        <p className="font-semibold text-[#1C1917] text-base">
          Do you own any silver?
        </p>
        <div className="grid grid-cols-2 gap-2.5 sm:max-w-sm">
          {[
            { value: true, label: "Yes" },
            { value: false, label: "No" },
          ].map((opt) => (
            <button
              key={String(opt.value)}
              type="button"
              onClick={() => update({ ownsSilver: opt.value })}
              className={`min-h-[44px] px-4 py-2 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                silver.ownsSilver === opt.value
                  ? "border-[#0F5132] bg-[#0F5132]/5 text-[#0F5132]"
                  : "border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {silver.ownsSilver && (
        <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E6E1D6] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => update({ weightType: "exact" })}
              className={`min-h-[42px] px-3 py-2 rounded-lg border text-xs sm:text-sm font-medium text-left cursor-pointer ${
                silver.weightType === "exact"
                  ? "border-[#0F5132] bg-[#FFFFFF] text-[#0F5132] ring-1 ring-[#0F5132]"
                  : "border-[#E6E1D6] bg-[#FFFFFF]/60 text-[#78716C]"
              }`}
            >
              Exact Weight
            </button>
            <button
              type="button"
              onClick={() => update({ weightType: "approximate" })}
              className={`min-h-[42px] px-3 py-2 rounded-lg border text-xs sm:text-sm font-medium text-left cursor-pointer ${
                silver.weightType === "approximate"
                  ? "border-[#0F5132] bg-[#FFFFFF] text-[#0F5132] ring-1 ring-[#0F5132]"
                  : "border-[#E6E1D6] bg-[#FFFFFF]/60 text-[#78716C]"
              }`}
            >
              Approximate Weight
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {SILVER_QUICK_TOLA.map((opt) => {
              const isSelected =
                silver.unit === "tola" && silver.weight === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    update({ unit: "tola", weight: opt.value })
                  }
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                    isSelected
                      ? "bg-[#0F5132] border-[#0F5132] text-[#FFFFFF]"
                      : "bg-[#FFFFFF] border-[#E6E1D6] text-[#1C1917]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="silver-weight"
                className="block text-xs font-semibold text-[#1C1917] mb-1"
              >
                Silver Weight
              </label>
              <input
                id="silver-weight"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                placeholder="0"
                value={silver.weight || ""}
                onChange={(e) =>
                  update({ weight: sanitizeNonNegativeNumber(e.target.value) })
                }
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-[#1C1917]"
              />
              {silver.weight > 0 && (
                <p className="text-[11px] text-[#78716C] mt-1">
                  {silver.unit === "tola"
                    ? `≈ ${formatWeight(gramsEquivalent)} grams`
                    : `≈ ${formatWeight(gramsEquivalent / 11.6638)} tola`}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="silver-unit"
                className="block text-xs font-semibold text-[#1C1917] mb-1"
              >
                Unit
              </label>
              <select
                id="silver-unit"
                value={silver.unit}
                onChange={(e) =>
                  update({ unit: e.target.value as "tola" | "grams" })
                }
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-sm text-[#1C1917]"
              >
                <option value="tola">Tola</option>
                <option value="grams">Grams</option>
              </select>
            </div>
          </div>

          <p className="text-xs text-[#78716C] leading-relaxed">
            Under the default Hanafi method, silver jewelry and silver utensils
            are zakatable. Do not include personal-use items made of steel,
            brass, glass, or other non-precious materials.
          </p>
        </div>
      )}
    </section>
  );
}
