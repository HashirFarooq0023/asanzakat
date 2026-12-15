"use client";

import { useState } from "react";
import type { GoldItem } from "@/types/zakat";
import { calculateGoldValue, tolaToGrams } from "@/lib/zakatCalculator";
import {
  formatPKR,
  formatWeight,
  sanitizeKarat,
  sanitizeNonNegativeNumber,
} from "@/lib/validation";

const QUICK_TOLA_OPTIONS = [
  { value: 0.25, label: "¼ Tola (0.25)" },
  { value: 0.5, label: "½ Tola (0.5)" },
  { value: 0.75, label: "¾ Tola (0.75)" },
  { value: 1, label: "1 Tola" },
  { value: 1.5, label: "1.5 Tola" },
  { value: 2, label: "2 Tola" },
  { value: 3, label: "3 Tola" },
  { value: 5, label: "5 Tola" },
];

const STANDARD_KARATS = [
  { karat: 24, desc: "24K — Pure gold (bars & biscuits)" },
  { karat: 23, desc: "23K — Very high-purity gold" },
  { karat: 22, desc: "22K — Common Pakistani gold jewelry" },
  { karat: 21, desc: "21K — Gulf & Arab jewelry" },
  { karat: 20, desc: "20K — Lower-purity gold jewelry" },
  { karat: 18, desc: "18K — Gold mixed with more alloy" },
];

interface GoldItemRowProps {
  item: GoldItem;
  index: number;
  canRemove: boolean;
  gold24kPerGram: number;
  onUpdate: (id: string, patch: Partial<GoldItem>) => void;
  onRemove: (id: string) => void;
}

export default function GoldItemRow({
  item,
  index,
  canRemove,
  gold24kPerGram,
  onUpdate,
  onRemove,
}: GoldItemRowProps) {
  const [showStonesHelper, setShowStonesHelper] = useState(false);

  const isStandardKarat = STANDARD_KARATS.some((k) => k.karat === item.karat);
  const itemValue = calculateGoldValue(
    item.weight,
    item.unit,
    item.karat,
    gold24kPerGram
  );
  const gramsEquivalent =
    item.unit === "tola" ? tolaToGrams(item.weight) : item.weight;

  const handleApplyNetGoldFromStones = (
    totalVal: number,
    nonGoldVal: number
  ) => {
    const net = Math.max(0, totalVal - nonGoldVal);
    onUpdate(item.id, {
      totalJewelryWeight: totalVal,
      nonGoldWeight: nonGoldVal,
      weight: Number(net.toFixed(3)),
    });
  };

  return (
    <div className="p-4 sm:p-5 rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] space-y-4">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-1">
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#0F5132]/10 text-[#0F5132] text-xs font-bold shrink-0">
            {index + 1}
          </span>
          <input
            type="text"
            aria-label={`Gold item ${index + 1} name`}
            placeholder="e.g., Gold Necklace, Bangles, Ring, Biscuit"
            value={item.label}
            onChange={(e) => onUpdate(item.id, { label: e.target.value })}
            className="w-full sm:max-w-xs min-h-[40px] px-3 py-1.5 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-sm font-semibold text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
          />
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <div className="text-left sm:text-right">
            <span className="block text-[11px] text-[#78716C]">
              {item.weightType === "approximate" ? "Estimated Value" : "Value"}
            </span>
            <span className="text-base font-bold text-[#0F5132]">
              {formatPKR(itemValue)}
            </span>
          </div>
          {canRemove && (
            <button
              type="button"
              onClick={() => onRemove(item.id)}
              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-xs font-medium text-[#78716C] hover:text-red-700 cursor-pointer"
            >
              Remove
            </button>
          )}
        </div>
      </div>

      {/* Weight Method Toggle: Exact vs Approximate */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onUpdate(item.id, { weightType: "exact" })}
          className={`min-h-[42px] px-3 py-2 rounded-lg border text-xs sm:text-sm font-medium text-left transition-colors cursor-pointer ${
            item.weightType === "exact"
              ? "border-[#0F5132] bg-[#FFFFFF] text-[#0F5132] ring-1 ring-[#0F5132]"
              : "border-[#E6E1D6] bg-[#FFFFFF]/60 text-[#78716C]"
          }`}
        >
          I Know the Exact Weight
        </button>
        <button
          type="button"
          onClick={() => onUpdate(item.id, { weightType: "approximate" })}
          className={`min-h-[42px] px-3 py-2 rounded-lg border text-xs sm:text-sm font-medium text-left transition-colors cursor-pointer ${
            item.weightType === "approximate"
              ? "border-[#0F5132] bg-[#FFFFFF] text-[#0F5132] ring-1 ring-[#0F5132]"
              : "border-[#E6E1D6] bg-[#FFFFFF]/60 text-[#78716C]"
          }`}
        >
          I Only Know Approximately
        </button>
      </div>

      {/* Quick Tola Estimates when Approximate */}
      {item.weightType === "approximate" && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#78716C]">
            Quick household estimates (tap to select, or enter custom weight
            below):
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_TOLA_OPTIONS.map((opt) => {
              const isSelected =
                item.unit === "tola" && item.weight === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    onUpdate(item.id, {
                      unit: "tola",
                      weight: opt.value,
                      weightType: "approximate",
                    })
                  }
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#0F5132] border-[#0F5132] text-[#FFFFFF]"
                      : "bg-[#FFFFFF] border-[#E6E1D6] text-[#1C1917] hover:border-[#0F5132]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Purity, Weight & Unit */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-5">
          <label className="block text-xs font-semibold text-[#1C1917] mb-1">
            Gold Purity (Karat)
          </label>
          <select
            aria-label="Gold purity karat"
            value={isStandardKarat ? String(item.karat) : "custom"}
            onChange={(e) => {
              const val = e.target.value;
              if (val === "custom") {
                onUpdate(item.id, { karat: 14 });
              } else {
                onUpdate(item.id, { karat: Number(val) });
              }
            }}
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-sm text-[#1C1917]"
          >
            {STANDARD_KARATS.map((k) => (
              <option key={k.karat} value={k.karat}>
                {k.desc}
              </option>
            ))}
            <option value="custom">Custom Karat (1K–24K)</option>
          </select>

          {!isStandardKarat && (
            <div className="mt-2">
              <label className="block text-[11px] font-medium text-[#78716C] mb-1">
                Enter Karat (1 to 24)
              </label>
              <input
                type="number"
                inputMode="decimal"
                min="1"
                max="24"
                step="0.5"
                value={item.karat}
                onChange={(e) =>
                  onUpdate(item.id, { karat: sanitizeKarat(e.target.value) })
                }
                className="w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-sm text-[#1C1917]"
              />
            </div>
          )}
        </div>

        <div className="sm:col-span-4">
          <label className="block text-xs font-semibold text-[#1C1917] mb-1">
            Net Gold Weight
          </label>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            placeholder="0"
            value={item.weight || ""}
            onChange={(e) =>
              onUpdate(item.id, {
                weight: sanitizeNonNegativeNumber(e.target.value),
              })
            }
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
          />
          {item.weight > 0 && (
            <p className="text-[11px] text-[#78716C] mt-1">
              {item.unit === "tola"
                ? `≈ ${formatWeight(gramsEquivalent)} grams`
                : `≈ ${formatWeight(gramsEquivalent / 11.6638)} tola`}
            </p>
          )}
        </div>

        <div className="sm:col-span-3">
          <label className="block text-xs font-semibold text-[#1C1917] mb-1">
            Unit
          </label>
          <select
            aria-label="Weight unit"
            value={item.unit}
            onChange={(e) =>
              onUpdate(item.id, { unit: e.target.value as "tola" | "grams" })
            }
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-sm text-[#1C1917]"
          >
            <option value="tola">Tola</option>
            <option value="grams">Grams</option>
          </select>
        </div>
      </div>

      {/* Stones, Beads & Non-Gold Helper + Optional Note */}
      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setShowStonesHelper((prev) => !prev)}
          className="text-xs font-medium text-[#0F5132] hover:underline text-left cursor-pointer"
        >
          {showStonesHelper
            ? "Hide stones / beads weight helper"
            : "Does this jewelry have stones, beads, or pearls?"}
        </button>

        {item.weightType === "approximate" && (
          <input
            type="text"
            aria-label="Optional note for this gold item"
            placeholder="Optional note (e.g., approx. 1 tola necklace)"
            value={item.note ?? ""}
            onChange={(e) => onUpdate(item.id, { note: e.target.value })}
            className="w-full sm:w-64 min-h-[36px] px-2.5 py-1 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-xs text-[#1C1917]"
          />
        )}
      </div>

      {showStonesHelper && (
        <div className="p-3.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1D6] space-y-3">
          <p className="text-xs text-[#78716C] leading-relaxed">
            Enter the weight of the gold only. Do not include stones, beads,
            pearls, or other non-gold materials. If you only know the total
            jewelry weight, estimate the non-gold weight below to compute the
            net gold weight ({item.unit}).
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#1C1917] mb-1">
                Total Jewelry Weight ({item.unit})
              </label>
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                placeholder="0"
                value={item.totalJewelryWeight || ""}
                onChange={(e) =>
                  handleApplyNetGoldFromStones(
                    sanitizeNonNegativeNumber(e.target.value),
                    item.nonGoldWeight ?? 0
                  )
                }
                className="w-full min-h-[40px] px-2.5 py-1.5 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#1C1917] mb-1">
                Est. Non-Gold Weight ({item.unit})
              </label>
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                placeholder="0"
                value={item.nonGoldWeight || ""}
                onChange={(e) =>
                  handleApplyNetGoldFromStones(
                    item.totalJewelryWeight ?? 0,
                    sanitizeNonNegativeNumber(e.target.value)
                  )
                }
                className="w-full min-h-[40px] px-2.5 py-1.5 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-sm"
              />
            </div>
            <div className="flex flex-col justify-end">
              <span className="text-[11px] text-[#78716C]">Net Gold Weight</span>
              <span className="text-sm font-bold text-[#0F5132]">
                {formatWeight(item.weight)} {item.unit}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
