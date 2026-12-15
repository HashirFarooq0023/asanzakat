"use client";

import type { ReactNode } from "react";

interface GuidedStep {
  title: string;
  description: string;
  content: ReactNode;
}

interface GuidedCalculatorProps {
  steps: GuidedStep[];
  currentStep: number;
  onStepChange: (step: number) => void;
  onFinish: () => void;
}

export default function GuidedCalculator({
  steps,
  currentStep,
  onStepChange,
  onFinish,
}: GuidedCalculatorProps) {
  const safeStep = Math.max(0, Math.min(currentStep, steps.length - 1));
  const active = steps[safeStep];
  const progressPercent = Math.round(((safeStep + 1) / steps.length) * 100);

  return (
    <div className="space-y-5">
      {/* Progress Bar */}
      <div className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-4">
        <div className="flex items-center justify-between text-xs font-semibold text-[#78716C] mb-2">
          <span>
            Step {safeStep + 1} of {steps.length}: {active.title}
          </span>
          <span className="text-[#0F5132]">{progressPercent}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-[#FAF8F5] overflow-hidden border border-[#E6E1D6]">
          <div
            className="h-full bg-[#0F5132] transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-xs text-[#78716C] mt-2">{active.description}</p>
      </div>

      {/* Active Step Content with smooth step transition */}
      <div key={safeStep} className="animate-fade-up">
        {active.content}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => onStepChange(Math.max(0, safeStep - 1))}
          disabled={safeStep === 0}
          className="min-h-[46px] px-5 py-2.5 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-sm font-semibold text-[#1C1917] hover:bg-[#FAF8F5] disabled:opacity-40 cursor-pointer"
        >
          Back
        </button>

        {safeStep < steps.length - 1 ? (
          <button
            type="button"
            onClick={() =>
              onStepChange(Math.min(steps.length - 1, safeStep + 1))
            }
            className="min-h-[46px] px-6 py-2.5 rounded-lg bg-[#0F5132] text-[#FFFFFF] text-sm font-semibold hover:bg-[#0B3D25] cursor-pointer"
          >
            Next Step
          </button>
        ) : (
          <button
            type="button"
            onClick={onFinish}
            className="min-h-[46px] px-6 py-2.5 rounded-lg bg-[#0F5132] text-[#FFFFFF] text-sm font-semibold hover:bg-[#0B3D25] cursor-pointer"
          >
            Calculate My Yearly Zakat
          </button>
        )}
      </div>
    </div>
  );
}
