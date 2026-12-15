"use client";

import type { CashAndMoney, ForeignCurrencyItem } from "@/types/zakat";
import { COMMON_CURRENCIES } from "@/lib/pakistanRates";
import { convertCurrencyToPKR } from "@/lib/zakatCalculator";
import { formatPKR, sanitizeNonNegativeNumber } from "@/lib/validation";

interface CashInputsProps {
  cash: CashAndMoney;
  usdToPkr: number;
  onChange: (updated: CashAndMoney) => void;
}

export default function CashInputs({
  cash,
  usdToPkr,
  onChange,
}: CashInputsProps) {
  const updateField = (patch: Partial<CashAndMoney>) => {
    onChange({ ...cash, ...patch });
  };

  const handleAddCurrency = () => {
    const newItem: ForeignCurrencyItem = {
      id: `fx-${Date.now()}`,
      currency: "USD",
      amount: 0,
      rateToPKR: usdToPkr || 277,
    };
    updateField({
      foreignCurrencies: [...cash.foreignCurrencies, newItem],
    });
  };

  const handleUpdateCurrency = (
    id: string,
    patch: Partial<ForeignCurrencyItem>
  ) => {
    updateField({
      foreignCurrencies: cash.foreignCurrencies.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    });
  };

  const handleCurrencyCodeChange = (id: string, code: string) => {
    const preset = COMMON_CURRENCIES.find((c) => c.code === code);
    const rate =
      code === "USD" ? usdToPkr || 277 : preset ? preset.defaultRate : 1;
    handleUpdateCurrency(id, { currency: code, rateToPKR: rate });
  };

  const handleRemoveCurrency = (id: string) => {
    updateField({
      foreignCurrencies: cash.foreignCurrencies.filter((c) => c.id !== id),
    });
  };

  return (
    <section
      aria-label="Cash and Money You Own"
      className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-4 sm:p-6 space-y-6"
    >
      <div>
        <span className="text-xs uppercase tracking-wider font-semibold text-[#0F5132]">
          Step 2
        </span>
        <h2 className="text-xl font-bold text-[#1C1917] mt-0.5">
          Cash &amp; Money You Own
        </h2>
        <p className="text-sm text-[#78716C] mt-1">
          Enter all amounts in Pakistani Rupees (PKR). Do not enter the same
          money in two different boxes.
        </p>
      </div>

      {/* Primary PKR Cash & Bank Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="cash-at-home"
            className="block text-sm font-semibold text-[#1C1917]"
          >
            Cash at Home (PKR)
          </label>
          <p className="text-xs text-[#78716C] mb-1.5">
            Money in your wallet, purse, home safe, or locker.
          </p>
          <input
            id="cash-at-home"
            type="number"
            inputMode="decimal"
            min="0"
            placeholder="0"
            value={cash.cashAtHome || ""}
            onChange={(e) =>
              updateField({
                cashAtHome: sanitizeNonNegativeNumber(e.target.value),
              })
            }
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132] focus:bg-[#FFFFFF]"
          />
        </div>

        <div>
          <label
            htmlFor="bank-savings"
            className="block text-sm font-semibold text-[#1C1917]"
          >
            Bank Savings Account (PKR)
          </label>
          <p className="text-xs text-[#78716C] mb-1.5">
            Total balance across all your savings accounts.
          </p>
          <input
            id="bank-savings"
            type="number"
            inputMode="decimal"
            min="0"
            placeholder="0"
            value={cash.bankSavings || ""}
            onChange={(e) =>
              updateField({
                bankSavings: sanitizeNonNegativeNumber(e.target.value),
              })
            }
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132] focus:bg-[#FFFFFF]"
          />
        </div>

        <div>
          <label
            htmlFor="bank-current"
            className="block text-sm font-semibold text-[#1C1917]"
          >
            Current Bank Account (PKR)
          </label>
          <p className="text-xs text-[#78716C] mb-1.5">
            Total balance in all your current accounts and mobile wallets
            (Easypaisa, JazzCash, SadaPay, etc.).
          </p>
          <input
            id="bank-current"
            type="number"
            inputMode="decimal"
            min="0"
            placeholder="0"
            value={cash.bankCurrent || ""}
            onChange={(e) =>
              updateField({
                bankCurrent: sanitizeNonNegativeNumber(e.target.value),
              })
            }
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132] focus:bg-[#FFFFFF]"
          />
        </div>

        <div>
          <label
            htmlFor="prize-bonds"
            className="block text-sm font-semibold text-[#1C1917]"
          >
            Prize Bonds (PKR)
          </label>
          <p className="text-xs text-[#78716C] mb-1.5">
            Face value of all prize bonds you currently own.
          </p>
          <input
            id="prize-bonds"
            type="number"
            inputMode="decimal"
            min="0"
            placeholder="0"
            value={cash.prizeBonds || ""}
            onChange={(e) =>
              updateField({
                prizeBonds: sanitizeNonNegativeNumber(e.target.value),
              })
            }
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132] focus:bg-[#FFFFFF]"
          />
        </div>
      </div>

      {/* Committee / BC Money */}
      <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E6E1D6] space-y-2">
        <label
          htmlFor="committee-money"
          className="block text-sm font-semibold text-[#1C1917]"
        >
          Committee / BC Money (PKR)
        </label>
        <p className="text-xs text-[#78716C] leading-relaxed">
          Enter only the amount you have already paid in and have not yet
          received back. Do not count future committee installments you have not
          paid yet. If you already received your committee payout and it is
          sitting in your cash or bank balance above, do not enter it again here.
        </p>
        <input
          id="committee-money"
          type="number"
          inputMode="decimal"
          min="0"
          placeholder="0"
          value={cash.committeeMoney || ""}
          onChange={(e) =>
            updateField({
              committeeMoney: sanitizeNonNegativeNumber(e.target.value),
            })
          }
          className="w-full sm:max-w-xs min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
        />
      </div>

      {/* Foreign Currency */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-[#1C1917]">
              Foreign Currency (USD, GBP, EUR, AED, SAR, or others)
            </p>
            <p className="text-xs text-[#78716C]">
              Dollars or other foreign cash or foreign bank balances you own.
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddCurrency}
            className="min-h-[42px] px-4 py-2 rounded-lg border border-[#0F5132] text-[#0F5132] text-sm font-semibold hover:bg-[#0F5132]/5 transition-colors cursor-pointer shrink-0"
          >
            + Add Foreign Currency
          </button>
        </div>

        {cash.foreignCurrencies.length > 0 && (
          <div className="space-y-3">
            {cash.foreignCurrencies.map((item) => {
              const pkrValue = convertCurrencyToPKR(
                item.amount,
                item.rateToPKR
              );
              const isPreset = COMMON_CURRENCIES.some(
                (c) => c.code === item.currency
              );

              return (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
                >
                  <div className="sm:col-span-3">
                    <label className="block text-xs font-semibold text-[#1C1917] mb-1">
                      Currency
                    </label>
                    <select
                      aria-label="Foreign currency"
                      value={isPreset ? item.currency : "OTHER"}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === "OTHER") {
                          handleUpdateCurrency(item.id, { currency: "Custom" });
                        } else {
                          handleCurrencyCodeChange(item.id, val);
                        }
                      }}
                      className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-[#1C1917]"
                    >
                      {COMMON_CURRENCIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                      <option value="OTHER">Other Currency</option>
                    </select>
                  </div>

                  {!isPreset && (
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#1C1917] mb-1">
                        Code
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. CAD"
                        value={item.currency}
                        onChange={(e) =>
                          handleUpdateCurrency(item.id, {
                            currency: e.target.value.toUpperCase(),
                          })
                        }
                        className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-[#1C1917]"
                      />
                    </div>
                  )}

                  <div className={isPreset ? "sm:col-span-3" : "sm:col-span-2"}>
                    <label className="block text-xs font-semibold text-[#1C1917] mb-1">
                      Amount
                    </label>
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      placeholder="0"
                      value={item.amount || ""}
                      onChange={(e) =>
                        handleUpdateCurrency(item.id, {
                          amount: sanitizeNonNegativeNumber(e.target.value),
                        })
                      }
                      className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-[#1C1917]"
                    />
                  </div>

                  <div className={isPreset ? "sm:col-span-3" : "sm:col-span-2"}>
                    <label className="block text-xs font-semibold text-[#1C1917] mb-1">
                      Rate to PKR
                    </label>
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="any"
                      value={item.rateToPKR || ""}
                      onChange={(e) =>
                        handleUpdateCurrency(item.id, {
                          rateToPKR: sanitizeNonNegativeNumber(e.target.value),
                        })
                      }
                      className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-[#1C1917]"
                    />
                  </div>

                  <div className="sm:col-span-3 flex items-center justify-between gap-2 pt-1">
                    <div>
                      <span className="block text-[11px] text-[#78716C]">
                        Value in PKR
                      </span>
                      <span className="text-sm font-bold text-[#0F5132]">
                        {formatPKR(pkrValue)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveCurrency(item.id)}
                      className="min-h-[38px] px-2.5 py-1 text-xs font-medium text-[#78716C] hover:text-red-700 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Money Given to Others (Money People Owe You) */}
      <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E6E1D6] space-y-3">
        <div>
          <label
            htmlFor="loans-given"
            className="block text-sm font-semibold text-[#1C1917]"
          >
            Money People Owe You (PKR)
          </label>
          <p className="text-xs text-[#78716C] mt-0.5">
            Money you lent to relatives, friends, or customers that you expect
            to get back.
          </p>
        </div>

        <input
          id="loans-given"
          type="number"
          inputMode="decimal"
          min="0"
          placeholder="0"
          value={cash.loansGivenAmount || ""}
          onChange={(e) =>
            updateField({
              loansGivenAmount: sanitizeNonNegativeNumber(e.target.value),
            })
          }
          className="w-full sm:max-w-xs min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FFFFFF] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
        />

        {cash.loansGivenAmount > 0 && (
          <div className="space-y-2 pt-1">
            <p className="text-sm font-medium text-[#1C1917]">
              Will the person return this money, and do you reasonably expect to
              receive it?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { value: "expected", label: "Yes, I expect to receive it" },
                { value: "doubtful", label: "No, I may not receive it" },
                { value: "unsure", label: "I am unsure" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    updateField({
                      loansRecoverability:
                        opt.value as CashAndMoney["loansRecoverability"],
                    })
                  }
                  className={`min-h-[42px] px-3 py-2 rounded-lg border text-xs sm:text-sm font-medium text-left transition-colors cursor-pointer ${
                    cash.loansRecoverability === opt.value
                      ? "border-[#0F5132] bg-[#0F5132]/5 text-[#0F5132]"
                      : "border-[#E6E1D6] bg-[#FFFFFF] text-[#1C1917]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#78716C] leading-relaxed">
              {cash.loansRecoverability === "expected"
                ? "Recoverable loans are included in your zakatable wealth."
                : "Doubtful or uncertain loans are excluded from immediate Zakat calculation. Under Hanafi guidance, if you later receive the money back, consult a scholar regarding past years."}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
