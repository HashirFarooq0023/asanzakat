"use client";

import type { ImmediateDebts } from "@/types/zakat";
import { calculateEligibleDebts } from "@/lib/zakatCalculator";
import { formatPKR, sanitizeNonNegativeNumber } from "@/lib/validation";

interface DebtInputsProps {
  debts: ImmediateDebts;
  onChange: (updated: ImmediateDebts) => void;
}

export default function DebtInputs({ debts, onChange }: DebtInputsProps) {
  const totalDebts = calculateEligibleDebts(debts);

  const update = (patch: Partial<ImmediateDebts>) => {
    onChange({ ...debts, ...patch });
  };

  return (
    <section
      aria-label="Loans and Bills You Need to Pay"
      className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-xl p-4 sm:p-6 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-[#0F5132]">
            Step 6
          </span>
          <h2 className="text-xl font-bold text-[#1C1917] mt-0.5">
            Loans and Bills You Need to Pay
          </h2>
          <p className="text-sm text-[#78716C] mt-1">
            Only enter debts that are currently due and deductible under the
            default Hanafi calculation method.
          </p>
        </div>

        <div className="sm:text-right shrink-0 bg-[#FAF8F5] border border-[#E6E1D6] rounded-lg px-3.5 py-2">
          <span className="block text-xs text-[#78716C]">
            Bills &amp; Loans Deducted
          </span>
          <span className="text-lg font-bold text-[#1C1917]">
            {formatPKR(totalDebts)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="debt-installments"
            className="block text-sm font-semibold text-[#1C1917]"
          >
            Loan Installments Due Now (PKR)
          </label>
          <p className="text-xs text-[#78716C] mb-1.5">
            Only the installment(s) currently due for payment, not future years.
          </p>
          <input
            id="debt-installments"
            type="number"
            inputMode="decimal"
            min="0"
            placeholder="0"
            value={debts.loanInstallmentsDue || ""}
            onChange={(e) =>
              update({
                loanInstallmentsDue: sanitizeNonNegativeNumber(e.target.value),
              })
            }
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132] focus:bg-[#FFFFFF]"
          />
        </div>

        <div>
          <label
            htmlFor="debt-bills"
            className="block text-sm font-semibold text-[#1C1917]"
          >
            Unpaid Utility Bills (PKR)
          </label>
          <p className="text-xs text-[#78716C] mb-1.5">
            Electricity, gas, water, school fees, or rent currently payable.
          </p>
          <input
            id="debt-bills"
            type="number"
            inputMode="decimal"
            min="0"
            placeholder="0"
            value={debts.unpaidUtilityBills || ""}
            onChange={(e) =>
              update({
                unpaidUtilityBills: sanitizeNonNegativeNumber(e.target.value),
              })
            }
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132] focus:bg-[#FFFFFF]"
          />
        </div>

        <div>
          <label
            htmlFor="debt-borrowed"
            className="block text-sm font-semibold text-[#1C1917]"
          >
            Borrowed Money Due (PKR)
          </label>
          <p className="text-xs text-[#78716C] mb-1.5">
            Money you borrowed from a person and must return now or on demand.
          </p>
          <input
            id="debt-borrowed"
            type="number"
            inputMode="decimal"
            min="0"
            placeholder="0"
            value={debts.borrowedMoneyDue || ""}
            onChange={(e) =>
              update({
                borrowedMoneyDue: sanitizeNonNegativeNumber(e.target.value),
              })
            }
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132] focus:bg-[#FFFFFF]"
          />
        </div>

        <div>
          <label
            htmlFor="debt-other"
            className="block text-sm font-semibold text-[#1C1917]"
          >
            Other Immediate Debts (PKR)
          </label>
          <p className="text-xs text-[#78716C] mb-1.5">
            Other qualifying short-term liabilities (e.g., unpaid credit card
            bill or supplier dues).
          </p>
          <input
            id="debt-other"
            type="number"
            inputMode="decimal"
            min="0"
            placeholder="0"
            value={debts.otherImmediateDebts || ""}
            onChange={(e) =>
              update({
                otherImmediateDebts: sanitizeNonNegativeNumber(e.target.value),
              })
            }
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#0F5132] focus:bg-[#FFFFFF]"
          />
        </div>
      </div>

      <div className="p-3.5 rounded-lg bg-[#FAF8F5] border border-[#E6E1D6] text-xs text-[#78716C] leading-relaxed">
        <strong className="text-[#1C1917]">Important Debt Guidance:</strong> Do
        not automatically deduct the entire remaining balance of a 10- or
        20-year home loan or all future installments—only deduct what is
        currently due. Debt deduction rules have scholarly detail across
        schools; consult a scholar if you have complex long-term liabilities.
      </div>
    </section>
  );
}
