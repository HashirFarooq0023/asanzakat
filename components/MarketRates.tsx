"use client";

import { useState } from "react";
import type { MarketRates as MarketRatesType } from "@/types/zakat";
import {
  DEFAULT_MARKET_RATES,
  syncRatesFromPerGram,
  syncRatesFromPerTola,
} from "@/lib/zakatCalculator";
import { sanitizeNonNegativeNumber } from "@/lib/validation";
import type { RatesApiResponse } from "@/lib/pakistanRates";

interface MarketRatesProps {
  rates: MarketRatesType;
  onChange: (updated: MarketRatesType) => void;
}

export default function MarketRates({ rates, onChange }: MarketRatesProps) {
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);

  const handleGoldGramChange = (val: string) => {
    const synced = syncRatesFromPerGram(sanitizeNonNegativeNumber(val));
    onChange({
      ...rates,
      gold24kPerGram: synced.perGram,
      gold24kPerTola: synced.perTola,
      isManualOverride: true,
      sourceLabel: "Manual rate entered by you",
    });
  };

  const handleGoldTolaChange = (val: string) => {
    const synced = syncRatesFromPerTola(sanitizeNonNegativeNumber(val));
    onChange({
      ...rates,
      gold24kPerGram: synced.perGram,
      gold24kPerTola: synced.perTola,
      isManualOverride: true,
      sourceLabel: "Manual rate entered by you",
    });
  };

  const handleSilverGramChange = (val: string) => {
    const synced = syncRatesFromPerGram(sanitizeNonNegativeNumber(val));
    onChange({
      ...rates,
      silverPerGram: synced.perGram,
      silverPerTola: synced.perTola,
      isManualOverride: true,
      sourceLabel: "Manual rate entered by you",
    });
  };

  const handleSilverTolaChange = (val: string) => {
    const synced = syncRatesFromPerTola(sanitizeNonNegativeNumber(val));
    onChange({
      ...rates,
      silverPerGram: synced.perGram,
      silverPerTola: synced.perTola,
      isManualOverride: true,
      sourceLabel: "Manual rate entered by you",
    });
  };

  const handleUsdChange = (val: string) => {
    onChange({
      ...rates,
      usdToPkr: sanitizeNonNegativeNumber(val),
      isManualOverride: true,
      sourceLabel: "Manual rate entered by you",
    });
  };

  const handleFetchRates = async () => {
    setLoading(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/pakistan-rates");
      const data = (await res.json()) as RatesApiResponse;
      onChange({
        ...data.rates,
        isManualOverride: false,
      });
      setStatusMsg(data.message);
    } catch {
      setStatusMsg(
        "Could not reach the rate service. Your current editable rates were kept."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResetDefaults = () => {
    onChange({ ...DEFAULT_MARKET_RATES });
    setStatusMsg("Reset to editable default reference rates.");
  };

  return (
    <section
      aria-label="Pakistan Market Rates"
      className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-4 sm:p-6 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#1C1917]">
            Pakistan Gold, Silver &amp; USD Rates
          </h2>
          <p className="text-sm text-[#78716C] mt-1">
            Enter the latest rate from your local jeweler. Gold and silver
            prices may differ between cities and shops.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="min-h-[42px] px-3.5 py-2 rounded-lg border border-[#0F5132] bg-[#FFFFFF] text-sm font-semibold text-[#0F5132] hover:bg-[#0F5132]/5 transition-colors cursor-pointer"
          >
            {expanded ? "Hide Rate Inputs" : "Edit Rates"}
          </button>
          <button
            type="button"
            onClick={handleFetchRates}
            disabled={loading}
            className="min-h-[42px] px-3.5 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-sm font-medium text-[#0F5132] hover:bg-[#E6E1D6]/40 disabled:opacity-60 transition-colors cursor-pointer"
          >
            {loading ? "Checking..." : "Update Reference Rates"}
          </button>
          {rates.isManualOverride && (
            <button
              type="button"
              onClick={handleResetDefaults}
              className="min-h-[42px] px-3 py-2 rounded-lg text-xs font-medium text-[#78716C] hover:text-[#1C1917] underline cursor-pointer"
            >
              Reset Defaults
            </button>
          )}
        </div>
      </div>

      {/* Compact Rate Summary Strip when collapsed */}
      {!expanded && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm bg-[#FAF8F5] border border-[#E6E1D6] rounded-lg px-3.5 py-2.5">
          <span>
            <strong className="text-[#1C1917]">24K Gold:</strong>{" "}
            <span className="text-[#0F5132] font-semibold">
              PKR {rates.gold24kPerTola.toLocaleString("en-PK")}/tola
            </span>{" "}
            <span className="text-[#78716C]">
              (PKR {rates.gold24kPerGram.toLocaleString("en-PK")}/g)
            </span>
          </span>
          <span>
            <strong className="text-[#1C1917]">Silver:</strong>{" "}
            <span className="text-[#0F5132] font-semibold">
              PKR {rates.silverPerTola.toLocaleString("en-PK")}/tola
            </span>
          </span>
          <span>
            <strong className="text-[#1C1917]">USD:</strong>{" "}
            <span className="text-[#1C1917] font-semibold">
              PKR {rates.usdToPkr}
            </span>
          </span>
        </div>
      )}

      {/* Editable Rate Inputs — mobile-first grid */}
      {expanded && (
      <div className="animate-soft-fade grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <div>
          <label
            htmlFor="rate-gold-gram"
            className="block text-xs font-semibold text-[#1C1917] mb-1.5"
          >
            24K Gold / Gram (PKR)
          </label>
          <input
            id="rate-gold-gram"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={rates.gold24kPerGram || ""}
            onChange={(e) => handleGoldGramChange(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132] focus:bg-[#FFFFFF]"
          />
        </div>

        <div>
          <label
            htmlFor="rate-gold-tola"
            className="block text-xs font-semibold text-[#1C1917] mb-1.5"
          >
            24K Gold / Tola (PKR)
          </label>
          <input
            id="rate-gold-tola"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={rates.gold24kPerTola || ""}
            onChange={(e) => handleGoldTolaChange(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132] focus:bg-[#FFFFFF]"
          />
        </div>

        <div>
          <label
            htmlFor="rate-silver-gram"
            className="block text-xs font-semibold text-[#1C1917] mb-1.5"
          >
            Silver / Gram (PKR)
          </label>
          <input
            id="rate-silver-gram"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={rates.silverPerGram || ""}
            onChange={(e) => handleSilverGramChange(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132] focus:bg-[#FFFFFF]"
          />
        </div>

        <div>
          <label
            htmlFor="rate-silver-tola"
            className="block text-xs font-semibold text-[#1C1917] mb-1.5"
          >
            Silver / Tola (PKR)
          </label>
          <input
            id="rate-silver-tola"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={rates.silverPerTola || ""}
            onChange={(e) => handleSilverTolaChange(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132] focus:bg-[#FFFFFF]"
          />
        </div>

        <div>
          <label
            htmlFor="rate-usd-pkr"
            className="block text-xs font-semibold text-[#1C1917] mb-1.5"
          >
            1 USD to PKR
          </label>
          <input
            id="rate-usd-pkr"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={rates.usdToPkr || ""}
            onChange={(e) => handleUsdChange(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132] focus:bg-[#FFFFFF]"
          />
        </div>
      </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#78716C] pt-1">
        <p>
          <span className="font-medium text-[#1C1917]">Rate status:</span>{" "}
          {rates.sourceLabel}
          {rates.lastUpdated
            ? ` · Updated ${new Date(rates.lastUpdated).toLocaleString("en-PK")}`
            : ""}
        </p>
        <p className="whitespace-nowrap shrink-0">
          1 Tola = 11.6638 Grams (auto-synced)
        </p>
      </div>

      {statusMsg && (
        <p className="text-xs text-[#0F5132] bg-[#FAF8F5] border border-[#E6E1D6] rounded-lg px-3 py-2">
          {statusMsg}
        </p>
      )}
    </section>
  );
}
