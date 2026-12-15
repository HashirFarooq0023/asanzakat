"use client";

import type { BusinessAndInvestments, InvestmentType } from "@/types/zakat";
import { sanitizeNonNegativeNumber } from "@/lib/validation";

interface BusinessInputsProps {
  business: BusinessAndInvestments;
  onChange: (updated: BusinessAndInvestments) => void;
}

export default function BusinessInputs({
  business,
  onChange,
}: BusinessInputsProps) {
  const update = (patch: Partial<BusinessAndInvestments>) => {
    onChange({ ...business, ...patch });
  };

  return (
    <div className="space-y-6">
      <section
        aria-label="Business Stock and Investments"
        className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-4 sm:p-6 space-y-6"
      >
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-[#0F5132]">
            Step 5 (Optional)
          </span>
          <h2 className="text-xl font-bold text-[#1C1917] mt-0.5">
            Business Stock &amp; Investments
          </h2>
          <p className="text-sm text-[#78716C] mt-1">
            Skip or select &ldquo;No&rdquo; if you do not own a shop, business
            inventory, shares, or mutual funds.
          </p>
        </div>

        {/* A. Business Stock */}
        <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E6E1D6] space-y-3">
          <p className="font-semibold text-[#1C1917] text-base">
            Do you own a shop or business with goods available for sale?
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:max-w-sm">
            {[
              { value: true, label: "Yes" },
              { value: false, label: "No" },
            ].map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => update({ hasBusinessStock: opt.value })}
                className={`min-h-[42px] px-4 py-2 rounded-lg border text-sm font-semibold cursor-pointer ${
                  business.hasBusinessStock === opt.value
                    ? "border-[#0F5132] bg-[#0F5132]/5 text-[#0F5132]"
                    : "border-[#E6E1D6] bg-[#FFFFFF] text-[#1C1917]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {business.hasBusinessStock && (
            <div className="space-y-3 pt-2">
              <div>
                <label
                  htmlFor="business-stock-value"
                  className="block text-sm font-semibold text-[#1C1917]"
                >
                  Current Selling Value of Stock (PKR)
                </label>
                <p className="text-xs text-[#78716C] mb-1.5">
                  Enter the current market/selling value of goods that you keep
                  in your shop or business for sale. Do not re-enter business
                  cash or customer receivables already entered in Step 2.
                </p>
                <input
                  id="business-stock-value"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  placeholder="0"
                  value={business.businessStockValue || ""}
                  onChange={(e) =>
                    update({
                      businessStockValue: sanitizeNonNegativeNumber(
                        e.target.value
                      ),
                    })
                  }
                  className="w-full sm:max-w-xs min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-[#1C1917]"
                />
              </div>

              <div>
                <label
                  htmlFor="business-stock-note"
                  className="block text-xs font-semibold text-[#1C1917] mb-1"
                >
                  Optional Stock Breakdown Note
                </label>
                <input
                  id="business-stock-note"
                  type="text"
                  placeholder="e.g., grocery inventory, garments stock"
                  value={business.businessStockNote ?? ""}
                  onChange={(e) =>
                    update({ businessStockNote: e.target.value })
                  }
                  className="w-full sm:max-w-md min-h-[42px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-sm text-[#1C1917]"
                />
              </div>

              <div className="text-xs text-[#78716C] bg-[#FFFFFF] border border-[#E6E1D6] rounded-lg p-3 leading-relaxed">
                <strong className="text-[#1C1917]">
                  Do NOT include fixed business assets:
                </strong>{" "}
                Shop building, personal car, office furniture, computers used
                for work, factory machinery, or equipment used to operate the
                business.
              </div>
            </div>
          )}
        </div>

        {/* B. Shares and Mutual Funds */}
        <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E6E1D6] space-y-3">
          <p className="font-semibold text-[#1C1917] text-base">
            Do you own shares or mutual funds?
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:max-w-sm">
            {[
              { value: true, label: "Yes" },
              { value: false, label: "No" },
            ].map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => update({ hasInvestments: opt.value })}
                className={`min-h-[42px] px-4 py-2 rounded-lg border text-sm font-semibold cursor-pointer ${
                  business.hasInvestments === opt.value
                    ? "border-[#0F5132] bg-[#0F5132]/5 text-[#0F5132]"
                    : "border-[#E6E1D6] bg-[#FFFFFF] text-[#1C1917]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {business.hasInvestments && (
            <div className="space-y-3 pt-2">
              <div>
                <label
                  htmlFor="investment-type"
                  className="block text-xs font-semibold text-[#1C1917] mb-1"
                >
                  Investment Purpose / Type
                </label>
                <select
                  id="investment-type"
                  value={business.investmentType}
                  onChange={(e) =>
                    update({
                      investmentType: e.target.value as InvestmentType,
                    })
                  }
                  className="w-full sm:max-w-md min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-sm text-[#1C1917]"
                >
                  <option value="trading">
                    Shares held for trading / resale (100% market value)
                  </option>
                  <option value="islamic_fund">
                    Islamic Mutual Fund / Cash Fund
                  </option>
                  <option value="long_term">
                    Long-term dividend shares
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="investment-market-value"
                    className="block text-xs font-semibold text-[#1C1917] mb-1"
                  >
                    Current Market Value (PKR)
                  </label>
                  <input
                    id="investment-market-value"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    placeholder="0"
                    value={business.investmentMarketValue || ""}
                    onChange={(e) =>
                      update({
                        investmentMarketValue: sanitizeNonNegativeNumber(
                          e.target.value
                        ),
                      })
                    }
                    className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-[#1C1917]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="investment-qty"
                    className="block text-xs font-semibold text-[#1C1917] mb-1"
                  >
                    Or Quantity (Optional)
                  </label>
                  <input
                    id="investment-qty"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    placeholder="0"
                    value={business.investmentQuantity || ""}
                    onChange={(e) =>
                      update({
                        investmentQuantity: sanitizeNonNegativeNumber(
                          e.target.value
                        ),
                      })
                    }
                    className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-[#1C1917]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="investment-unit-price"
                    className="block text-xs font-semibold text-[#1C1917] mb-1"
                  >
                    Unit Price PKR (Optional)
                  </label>
                  <input
                    id="investment-unit-price"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    placeholder="0"
                    value={business.investmentUnitPrice || ""}
                    onChange={(e) =>
                      update({
                        investmentUnitPrice: sanitizeNonNegativeNumber(
                          e.target.value
                        ),
                      })
                    }
                    className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-[#1C1917]"
                  />
                </div>
              </div>

              <p className="text-xs text-[#78716C] leading-relaxed">
                <strong className="text-[#1C1917]">Default assumption:</strong>{" "}
                If you hold shares for trading or a liquid money-market/cash
                fund, 100% of current market value is included. For long-term
                dividend shares or equity funds, some scholars calculate Zakat
                only on the company&apos;s zakatable current assets (excluding
                fixed machinery/buildings) if known.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Step 7 Educational Card — Things You Do Not Need to Enter */}
      <section
        aria-label="Things You Do Not Need to Enter"
        className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-4 sm:p-6 space-y-3"
      >
        <h3 className="text-lg font-bold text-[#1C1917]">
          Things You Do Not Need to Enter
        </h3>
        <p className="text-sm text-[#78716C]">
          Under the default Hanafi methodology, personal-use items are exempt
          from Zakat:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#1C1917]">
          <li className="flex items-center gap-2">
            <span className="text-[#0F5132] font-bold">·</span> The house you
            live in
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[#0F5132] font-bold">·</span> Personal car or
            motorcycle
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[#0F5132] font-bold">·</span> Personal
            clothing &amp; furniture
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[#0F5132] font-bold">·</span> Personal phones,
            laptops &amp; electronics
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[#0F5132] font-bold">·</span> Tools &amp;
            machinery used for work
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[#0F5132] font-bold">·</span> Personal-use
            household equipment
          </li>
        </ul>
        <p className="text-xs text-[#78716C] pt-1 leading-relaxed">
          Note: Investment properties bought for resale or rental income require
          separate treatment (rental savings sitting in your bank on your Zakat
          date are included in your bank balance).
        </p>
      </section>
    </div>
  );
}
