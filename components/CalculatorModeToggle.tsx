"use client";

import type { CalculatorMode } from "@/types/zakat";

interface CalculatorModeToggleProps {
  mode: CalculatorMode;
  onChange: (mode: CalculatorMode) => void;
}

export default function CalculatorModeToggle({
  mode,
  onChange,
}: CalculatorModeToggleProps) {
  return (
    <div
      role="group"
      aria-label="Calculator display mode"
      className="inline-flex w-full sm:w-auto rounded-xl border border-[#E6E1D6] bg-[#FFFFFF] p-1"
    >
      <button
        type="button"
        onClick={() => onChange("all")}
        aria-pressed={mode === "all"}
        className={`flex-1 sm:flex-initial min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold sm:whitespace-nowrap transition-colors cursor-pointer ${
          mode === "all"
            ? "bg-[#0F5132] text-[#FFFFFF]"
            : "text-[#78716C] hover:text-[#1C1917]"
        }`}
      >
        All Questions on One Page
      </button>
      <button
        type="button"
        onClick={() => onChange("guided")}
        aria-pressed={mode === "guided"}
        className={`flex-1 sm:flex-initial min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold sm:whitespace-nowrap transition-colors cursor-pointer ${
          mode === "guided"
            ? "bg-[#0F5132] text-[#FFFFFF]"
            : "text-[#78716C] hover:text-[#1C1917]"
        }`}
      >
        Step-by-Step Guided
      </button>
    </div>
  );
}
