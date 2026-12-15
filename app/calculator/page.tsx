"use client";

import { useEffect, useMemo, useState } from "react";
import type { ZakatCalculatorState } from "@/types/zakat";
import {
  calculateZakat,
  createDefaultCalculatorState,
} from "@/lib/zakatCalculator";
import {
  clearCalculatorState,
  loadCalculatorState,
  saveCalculatorState,
} from "@/lib/storage";
import MarketRates from "@/components/MarketRates";
import CalculatorModeToggle from "@/components/CalculatorModeToggle";
import NisabSelector from "@/components/NisabSelector";
import CashInputs from "@/components/CashInputs";
import GoldCalculator from "@/components/GoldCalculator";
import SilverCalculator from "@/components/SilverCalculator";
import BusinessInputs from "@/components/BusinessInputs";
import DebtInputs from "@/components/DebtInputs";
import GuidedCalculator from "@/components/GuidedCalculator";
import ZakatSummary from "@/components/ZakatSummary";
import PrintSummary from "@/components/PrintSummary";

export default function CalculatorPage() {
  const [state, setState] = useState<ZakatCalculatorState>(() =>
    createDefaultCalculatorState()
  );
  const [hydrated, setHydrated] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  // Load saved state safely on client mount to avoid SSR hydration mismatch
  useEffect(() => {
    const saved = loadCalculatorState();
    if (
      saved.basicInfo.zakatDateType === "today" &&
      !saved.basicInfo.preferredZakatDate
    ) {
      saved.basicInfo.preferredZakatDate = new Date().toISOString().slice(0, 10);
    }
    setState(saved);
    setHydrated(true);
  }, []);

  // Persist changes automatically to LocalStorage after hydration
  useEffect(() => {
    if (hydrated) {
      saveCalculatorState(state);
    }
  }, [state, hydrated]);

  const result = useMemo(() => calculateZakat(state), [state]);

  const handleShowSummary = () => {
    setShowSummary(true);
    setTimeout(() => {
      document
        .getElementById("zakat-final-summary")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  const handleClearAll = () => {
    clearCalculatorState();
    setState(createDefaultCalculatorState());
    setShowSummary(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const guidedSteps = [
    {
      title: "Basic Info & Nisab",
      description: "Set your Zakat date and choose Silver or Gold Nisab.",
      content: (
        <NisabSelector
          basicInfo={state.basicInfo}
          silverNisabPKR={result.silverNisabPKR}
          goldNisabPKR={result.goldNisabPKR}
          onChange={(basicInfo) => setState((prev) => ({ ...prev, basicInfo }))}
        />
      ),
    },
    {
      title: "Cash & Money",
      description:
        "Cash at home, bank accounts, foreign currency, prize bonds, committees, and recoverable loans.",
      content: (
        <CashInputs
          cash={state.cash}
          usdToPkr={state.rates.usdToPkr}
          onChange={(cash) => setState((prev) => ({ ...prev, cash }))}
        />
      ),
    },
    {
      title: "Gold You Own",
      description:
        "Add exact or approximate gold weights across 18K–24K purities in tola or grams.",
      content: (
        <GoldCalculator
          goldItems={state.goldItems}
          gold24kPerGram={state.rates.gold24kPerGram}
          onChange={(goldItems) => setState((prev) => ({ ...prev, goldItems }))}
        />
      ),
    },
    {
      title: "Silver You Own",
      description: "Silver jewelry, coins, bars, or household silver utensils.",
      content: (
        <SilverCalculator
          silver={state.silver}
          silverPerGram={state.rates.silverPerGram}
          onChange={(silver) => setState((prev) => ({ ...prev, silver }))}
        />
      ),
    },
    {
      title: "Business & Investments",
      description:
        "Optional shop stock for sale, shares, and mutual funds (plus personal exemptions).",
      content: (
        <BusinessInputs
          business={state.business}
          onChange={(business) => setState((prev) => ({ ...prev, business }))}
        />
      ),
    },
    {
      title: "Loans & Bills Due",
      description: "Immediate liabilities deductible under Hanafi rules.",
      content: (
        <DebtInputs
          debts={state.debts}
          onChange={(debts) => setState((prev) => ({ ...prev, debts }))}
        />
      ),
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 pb-24 lg:pb-12 space-y-6">
      {/* Page Header */}
      <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider font-semibold text-[#0F5132]">
            AsanZakat Calculator
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1C1917] mt-1">
            Calculate Your Yearly Zakat
          </h1>
          <p className="text-sm text-[#78716C] mt-1">
            Your progress is saved automatically on this device. Switch modes
            anytime without losing any entries.
          </p>
        </div>

        <CalculatorModeToggle
          mode={state.mode}
          onChange={(mode) => setState((prev) => ({ ...prev, mode }))}
        />
      </div>

      {/* Editable Market Rates */}
      <div className="no-print">
        <MarketRates
          rates={state.rates}
          onChange={(rates) => setState((prev) => ({ ...prev, rates }))}
        />
      </div>

      {/* Main Calculator Layout */}
      <div className="no-print grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          {state.mode === "all" ? (
            <>
              <NisabSelector
                basicInfo={state.basicInfo}
                silverNisabPKR={result.silverNisabPKR}
                goldNisabPKR={result.goldNisabPKR}
                onChange={(basicInfo) =>
                  setState((prev) => ({ ...prev, basicInfo }))
                }
              />
              <CashInputs
                cash={state.cash}
                usdToPkr={state.rates.usdToPkr}
                onChange={(cash) => setState((prev) => ({ ...prev, cash }))}
              />
              <GoldCalculator
                goldItems={state.goldItems}
                gold24kPerGram={state.rates.gold24kPerGram}
                onChange={(goldItems) =>
                  setState((prev) => ({ ...prev, goldItems }))
                }
              />
              <SilverCalculator
                silver={state.silver}
                silverPerGram={state.rates.silverPerGram}
                onChange={(silver) => setState((prev) => ({ ...prev, silver }))}
              />
              <BusinessInputs
                business={state.business}
                onChange={(business) =>
                  setState((prev) => ({ ...prev, business }))
                }
              />
              <DebtInputs
                debts={state.debts}
                onChange={(debts) => setState((prev) => ({ ...prev, debts }))}
              />

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleShowSummary}
                  className="w-full min-h-[52px] px-6 py-3.5 rounded-xl bg-[#0F5132] text-[#FFFFFF] text-base font-bold hover:bg-[#0B3D25] transition-colors cursor-pointer"
                >
                  Calculate My Yearly Zakat
                </button>
              </div>
            </>
          ) : (
            <GuidedCalculator
              steps={guidedSteps}
              currentStep={state.guidedStep}
              onStepChange={(guidedStep) =>
                setState((prev) => ({ ...prev, guidedStep }))
              }
              onFinish={handleShowSummary}
            />
          )}
        </div>

        <div className="lg:col-span-4">
          <ZakatSummary
            state={state}
            result={result}
            onShowFullSummary={handleShowSummary}
          />
        </div>
      </div>

      {/* Final Zakat Summary Sheet (Always rendered when requested, or visible when printing) */}
      <div className={showSummary ? "block" : "hidden print-only"}>
        <PrintSummary
          state={state}
          result={result}
          onClearAll={handleClearAll}
        />
      </div>
    </div>
  );
}
