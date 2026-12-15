"use client";

import type { BasicInfo } from "@/types/zakat";
import { formatPKR } from "@/lib/validation";

interface NisabSelectorProps {
  basicInfo: BasicInfo;
  silverNisabPKR: number;
  goldNisabPKR: number;
  onChange: (updated: BasicInfo) => void;
}

export default function NisabSelector({
  basicInfo,
  silverNisabPKR,
  goldNisabPKR,
  onChange,
}: NisabSelectorProps) {
  const update = (patch: Partial<BasicInfo>) => {
    onChange({ ...basicInfo, ...patch });
  };

  return (
    <section
      aria-label="Basic Zakat Information and Nisab"
      className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-4 sm:p-6 space-y-6"
    >
      <div>
        <span className="text-xs uppercase tracking-wider font-semibold text-[#0F5132]">
          Step 1
        </span>
        <h2 className="text-xl font-bold text-[#1C1917] mt-0.5">
          Basic Zakat Information &amp; Nisab
        </h2>
        <p className="text-sm text-[#78716C] mt-1">
          Answer a few simple questions to set your Zakat date and threshold.
          Default rules follow the commonly practiced Hanafi method in Pakistan.
        </p>
      </div>

      {/* Question 1 */}
      <div className="space-y-2">
        <p className="font-semibold text-[#1C1917] text-base">
          1. Are you calculating Zakat for yourself or someone else&apos;s wealth?
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            { value: "self", label: "Myself" },
            { value: "other", label: "Someone else (e.g., parent or spouse)" },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() =>
                update({ calculatingFor: opt.value as BasicInfo["calculatingFor"] })
              }
              className={`min-h-[46px] px-4 py-2.5 rounded-lg border text-left text-sm font-medium transition-colors cursor-pointer ${
                basicInfo.calculatingFor === opt.value
                  ? "border-[#0F5132] bg-[#0F5132]/5 text-[#0F5132]"
                  : "border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] hover:bg-[#FFFFFF]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-[#78716C]">
          Each adult Muslim pays Zakat on their own owned wealth separately so
          family assets are never counted twice.
        </p>
      </div>

      {/* Question 2 */}
      <div className="space-y-2">
        <p className="font-semibold text-[#1C1917] text-base">
          2. Have you reached your yearly Zakat date?
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            { value: "yes", label: "Yes, this is my yearly Zakat calculation" },
            { value: "estimate", label: "No, I am calculating an estimate" },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() =>
                update({
                  reachedZakatDate: opt.value as BasicInfo["reachedZakatDate"],
                })
              }
              className={`min-h-[46px] px-4 py-2.5 rounded-lg border text-left text-sm font-medium transition-colors cursor-pointer ${
                basicInfo.reachedZakatDate === opt.value
                  ? "border-[#0F5132] bg-[#0F5132]/5 text-[#0F5132]"
                  : "border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] hover:bg-[#FFFFFF]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Question 3 */}
      <div className="space-y-2">
        <p className="font-semibold text-[#1C1917] text-base">
          3. Have you owned at least the minimum wealth limit (Nisab) for one
          full Islamic lunar year?
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
            { value: "unsure", label: "I am not sure" },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() =>
                update({
                  hawlAndNisabStatus:
                    opt.value as BasicInfo["hawlAndNisabStatus"],
                })
              }
              className={`min-h-[46px] px-4 py-2.5 rounded-lg border text-left text-sm font-medium transition-colors cursor-pointer ${
                basicInfo.hawlAndNisabStatus === opt.value
                  ? "border-[#0F5132] bg-[#0F5132]/5 text-[#0F5132]"
                  : "border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] hover:bg-[#FFFFFF]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {basicInfo.hawlAndNisabStatus === "unsure" && (
          <p className="text-xs text-[#0F5132] bg-[#FAF8F5] border border-[#E6E1D6] rounded-lg px-3.5 py-2.5 leading-relaxed">
            In the Hanafi method, if your wealth was at or above Nisab at the
            start of your lunar year and again on your annual Zakat date, Hawl
            is considered complete—even if it fluctuated during the year. You
            can still calculate an estimate below.
          </p>
        )}
        {basicInfo.hawlAndNisabStatus === "no" && (
          <p className="text-xs text-[#78716C] bg-[#FAF8F5] border border-[#E6E1D6] rounded-lg px-3.5 py-2.5 leading-relaxed">
            Zakat is not obligatory until your wealth completes one lunar year
            above Nisab. You may still enter your assets below to see your
            estimated figures.
          </p>
        )}
      </div>

      {/* Question 4 — Annual Zakat Date */}
      <div className="space-y-2">
        <p className="font-semibold text-[#1C1917] text-base">
          4. Annual Zakat Date
        </p>
        <p className="text-xs text-[#78716C]">
          Your Zakat date is the day you check your qualifying wealth each year
          after the required Islamic lunar year (for example, 1st Ramadan).
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            { value: "today", label: "Use Today's Date" },
            { value: "hijri", label: "A Hijri Date (e.g. 1 Ramadan)" },
            { value: "custom", label: "Preferred Calendar Date" },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() =>
                update({
                  zakatDateType: opt.value as BasicInfo["zakatDateType"],
                  preferredZakatDate:
                    opt.value === "today"
                      ? new Date().toISOString().slice(0, 10)
                      : basicInfo.preferredZakatDate,
                })
              }
              className={`min-h-[46px] px-4 py-2.5 rounded-lg border text-left text-sm font-medium transition-colors cursor-pointer ${
                basicInfo.zakatDateType === opt.value
                  ? "border-[#0F5132] bg-[#0F5132]/5 text-[#0F5132]"
                  : "border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] hover:bg-[#FFFFFF]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {basicInfo.zakatDateType === "hijri" && (
          <input
            type="text"
            aria-label="Enter your annual Hijri Zakat date"
            placeholder="e.g., 1st Ramadan or 15th Sha'ban"
            value={basicInfo.preferredZakatDate}
            onChange={(e) => update({ preferredZakatDate: e.target.value })}
            className="w-full sm:max-w-sm min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
          />
        )}

        {basicInfo.zakatDateType === "custom" && (
          <input
            type="date"
            aria-label="Select preferred annual Zakat date"
            value={
              /^\d{4}-\d{2}-\d{2}$/.test(basicInfo.preferredZakatDate)
                ? basicInfo.preferredZakatDate
                : ""
            }
            onChange={(e) => update({ preferredZakatDate: e.target.value })}
            className="w-full sm:max-w-xs min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
          />
        )}
      </div>

      {/* Question 5 — Select Nisab */}
      <div className="space-y-2.5">
        <p className="font-semibold text-[#1C1917] text-base">
          5. Choose Minimum Wealth Limit (Nisab)
        </p>
        <p className="text-xs text-[#78716C]">
          Nisab is the minimum amount of savings, gold, or silver you must own
          before Zakat becomes obligatory. If your net wealth is below this
          amount, you do not have to pay Zakat.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => update({ nisabMethod: "silver" })}
            aria-pressed={basicInfo.nisabMethod === "silver"}
            className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
              basicInfo.nisabMethod === "silver"
                ? "border-[#0F5132] bg-[#0F5132]/5 ring-1 ring-[#0F5132]"
                : "border-[#E6E1D6] bg-[#FAF8F5] hover:bg-[#FFFFFF]"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="font-bold text-[#1C1917] text-base">
                Silver Nisab
              </span>
              <span className="text-xs font-semibold text-[#0F5132]">
                Hanafi Recommended
              </span>
            </div>
            <p className="text-lg font-bold text-[#0F5132] mt-1">
              {formatPKR(silverNisabPKR)}
            </p>
            <p className="text-xs text-[#78716C] mt-1 leading-relaxed">
              52.5 Tola (approx. 612.35 grams) of silver. Commonly recommended
              for mixed wealth (cash + gold/silver) in the Hanafi method because
              it benefits more people in need.
            </p>
          </button>

          <button
            type="button"
            onClick={() => update({ nisabMethod: "gold" })}
            aria-pressed={basicInfo.nisabMethod === "gold"}
            className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
              basicInfo.nisabMethod === "gold"
                ? "border-[#0F5132] bg-[#0F5132]/5 ring-1 ring-[#0F5132]"
                : "border-[#E6E1D6] bg-[#FAF8F5] hover:bg-[#FFFFFF]"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="font-bold text-[#1C1917] text-base">
                Gold Nisab
              </span>
              <span className="text-xs font-medium text-[#78716C]">
                7.5 Tola Gold
              </span>
            </div>
            <p className="text-lg font-bold text-[#1C1917] mt-1">
              {formatPKR(goldNisabPKR)}
            </p>
            <p className="text-xs text-[#78716C] mt-1 leading-relaxed">
              7.5 Tola (approx. 87.48 grams) of 24K gold. Used if you only own
              gold or follow scholarly opinions that apply the gold threshold.
            </p>
          </button>
        </div>
      </div>
    </section>
  );
}
