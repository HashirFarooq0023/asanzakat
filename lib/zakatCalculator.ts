import type {
  BusinessAndInvestments,
  CashAndMoney,
  ForeignCurrencyItem,
  GoldItem,
  ImmediateDebts,
  MarketRates,
  SilverHoldings,
  ZakatCalculationResult,
  ZakatCalculatorState,
} from "@/types/zakat";
import { sanitizeKarat, sanitizeNonNegativeNumber } from "./validation";

export const TOLA_TO_GRAMS = 11.6638;

export const GOLD_24K = 24 / 24;
export const GOLD_23K = 23 / 24;
export const GOLD_22K = 22 / 24;
export const GOLD_21K = 21 / 24;
export const GOLD_20K = 20 / 24;
export const GOLD_18K = 18 / 24;

export const SILVER_NISAB_TOLA = 52.5;
export const GOLD_NISAB_TOLA = 7.5;

export const ZAKAT_RATE = 0.025;

/**
 * Converts weight in tolas to grams (1 Tola = 11.6638 Grams).
 */
export function tolaToGrams(tola: number): number {
  const safe = sanitizeNonNegativeNumber(tola);
  return safe * TOLA_TO_GRAMS;
}

/**
 * Converts weight in grams to tolas (1 Tola = 11.6638 Grams).
 */
export function gramsToTola(grams: number): number {
  const safe = sanitizeNonNegativeNumber(grams);
  return safe / TOLA_TO_GRAMS;
}

/**
 * Converts a foreign currency amount into PKR using the provided exchange rate.
 */
export function convertCurrencyToPKR(amount: number, rateToPKR: number): number {
  const safeAmount = sanitizeNonNegativeNumber(amount);
  const safeRate = sanitizeNonNegativeNumber(rateToPKR);
  return safeAmount * safeRate;
}

/**
 * Calculates the PKR value of a gold weight at a given karat using the 24K per-gram rate.
 * Formula: Weight in Grams * 24K Price per Gram * (Karat / 24)
 */
export function calculateGoldValue(
  weight: number,
  unit: "tola" | "grams",
  karat: number,
  gold24kPerGram: number
): number {
  const safeWeight = sanitizeNonNegativeNumber(weight);
  const safeRate = sanitizeNonNegativeNumber(gold24kPerGram);
  const safeKarat = sanitizeKarat(karat);
  if (safeWeight === 0 || safeRate === 0) return 0;

  const grams = unit === "tola" ? tolaToGrams(safeWeight) : safeWeight;
  const purity = safeKarat / 24;
  return grams * safeRate * purity;
}

/**
 * Calculates the PKR value of silver using the editable silver per-gram rate.
 */
export function calculateSilverValue(
  weight: number,
  unit: "tola" | "grams",
  silverPerGram: number
): number {
  const safeWeight = sanitizeNonNegativeNumber(weight);
  const safeRate = sanitizeNonNegativeNumber(silverPerGram);
  if (safeWeight === 0 || safeRate === 0) return 0;

  const grams = unit === "tola" ? tolaToGrams(safeWeight) : safeWeight;
  return grams * safeRate;
}

/**
 * Calculates the Silver Nisab threshold in PKR (52.5 tola = ~612.35 grams).
 */
export function calculateSilverNisab(silverPerGram: number): number {
  const safeRate = sanitizeNonNegativeNumber(silverPerGram);
  return tolaToGrams(SILVER_NISAB_TOLA) * safeRate;
}

/**
 * Calculates the Gold Nisab threshold in PKR (7.5 tola = ~87.48 grams).
 */
export function calculateGoldNisab(gold24kPerGram: number): number {
  const safeRate = sanitizeNonNegativeNumber(gold24kPerGram);
  return tolaToGrams(GOLD_NISAB_TOLA) * safeRate;
}

/**
 * Calculates the total of foreign currencies in PKR.
 */
export function calculateForeignCurrenciesTotal(
  items: ForeignCurrencyItem[]
): number {
  if (!Array.isArray(items)) return 0;
  return items.reduce(
    (sum, item) => sum + convertCurrencyToPKR(item.amount, item.rateToPKR),
    0
  );
}

/**
 * Calculates total qualifying cash and monetary assets in PKR.
 * Doubtful or unsure loans given to others are excluded under the default Hanafi rule
 * for non-recoverable / doubtful debts.
 */
export function calculateCashTotal(cash: CashAndMoney): number {
  const cashAtHome = sanitizeNonNegativeNumber(cash.cashAtHome);
  const bankSavings = sanitizeNonNegativeNumber(cash.bankSavings);
  const bankCurrent = sanitizeNonNegativeNumber(cash.bankCurrent);
  const foreignTotal = calculateForeignCurrenciesTotal(cash.foreignCurrencies);
  const prizeBonds = sanitizeNonNegativeNumber(cash.prizeBonds);
  const committeeMoney = sanitizeNonNegativeNumber(cash.committeeMoney);
  const recoverableLoans =
    cash.loansRecoverability === "expected"
      ? sanitizeNonNegativeNumber(cash.loansGivenAmount)
      : 0;

  return (
    cashAtHome +
    bankSavings +
    bankCurrent +
    foreignTotal +
    prizeBonds +
    committeeMoney +
    recoverableLoans
  );
}

/**
 * Calculates the total PKR value of all gold items.
 */
export function calculateGoldTotal(
  items: GoldItem[],
  gold24kPerGram: number
): number {
  if (!Array.isArray(items)) return 0;
  return items.reduce(
    (sum, item) =>
      sum +
      calculateGoldValue(item.weight, item.unit, item.karat, gold24kPerGram),
    0
  );
}

/**
 * Calculates the total PKR value of silver holdings.
 */
export function calculateSilverTotal(
  silver: SilverHoldings,
  silverPerGram: number
): number {
  if (!silver.ownsSilver) return 0;
  return calculateSilverValue(silver.weight, silver.unit, silverPerGram);
}

/**
 * Calculates total zakatable business stock value in PKR.
 */
export function calculateBusinessTotal(
  business: BusinessAndInvestments
): number {
  if (!business.hasBusinessStock) return 0;
  return sanitizeNonNegativeNumber(business.businessStockValue);
}

/**
 * Calculates total zakatable investments in PKR.
 * Uses quantity * unitPrice if marketValue is not explicitly entered and both are > 0,
 * otherwise uses investmentMarketValue directly.
 */
export function calculateInvestmentTotal(
  business: BusinessAndInvestments
): number {
  if (!business.hasInvestments) return 0;
  const directValue = sanitizeNonNegativeNumber(business.investmentMarketValue);
  if (directValue > 0) return directValue;

  const qty = sanitizeNonNegativeNumber(business.investmentQuantity);
  const price = sanitizeNonNegativeNumber(business.investmentUnitPrice);
  return qty * price;
}

/**
 * Calculates total eligible immediate debts deductible under the default Hanafi method.
 */
export function calculateEligibleDebts(debts: ImmediateDebts): number {
  return (
    sanitizeNonNegativeNumber(debts.loanInstallmentsDue) +
    sanitizeNonNegativeNumber(debts.unpaidUtilityBills) +
    sanitizeNonNegativeNumber(debts.borrowedMoneyDue) +
    sanitizeNonNegativeNumber(debts.otherImmediateDebts)
  );
}

/**
 * Calculates Net Zakatable Wealth = Total Zakatable Assets - Eligible Debt Deductions.
 * Never returns a negative value.
 */
export function calculateNetZakatableWealth(
  totalAssets: number,
  eligibleDebts: number
): number {
  const safeAssets = sanitizeNonNegativeNumber(totalAssets);
  const safeDebts = sanitizeNonNegativeNumber(eligibleDebts);
  return Math.max(0, safeAssets - safeDebts);
}

/**
 * Performs the complete Zakat calculation and returns a structured breakdown.
 */
export function calculateZakat(
  state: ZakatCalculatorState
): ZakatCalculationResult {
  const { rates, basicInfo, cash, goldItems, silver, business, debts } = state;

  const cashAndBankTotal =
    sanitizeNonNegativeNumber(cash.cashAtHome) +
    sanitizeNonNegativeNumber(cash.bankSavings) +
    sanitizeNonNegativeNumber(cash.bankCurrent);

  const foreignCurrencyTotal = calculateForeignCurrenciesTotal(
    cash.foreignCurrencies
  );

  const recoverableLoans =
    cash.loansRecoverability === "expected"
      ? sanitizeNonNegativeNumber(cash.loansGivenAmount)
      : 0;

  const excludedDoubtfulLoans =
    cash.loansRecoverability !== "expected"
      ? sanitizeNonNegativeNumber(cash.loansGivenAmount)
      : 0;

  const prizeBondsAndReceivablesTotal =
    sanitizeNonNegativeNumber(cash.prizeBonds) +
    sanitizeNonNegativeNumber(cash.committeeMoney) +
    recoverableLoans;

  const cashTotal = calculateCashTotal(cash);
  const goldTotal = calculateGoldTotal(goldItems, rates.gold24kPerGram);
  const goldTotalGrams = goldItems.reduce((sum, item) => {
    const w = sanitizeNonNegativeNumber(item.weight);
    return sum + (item.unit === "tola" ? tolaToGrams(w) : w);
  }, 0);

  const silverTotal = calculateSilverTotal(silver, rates.silverPerGram);
  const silverTotalGrams = silver.ownsSilver
    ? silver.unit === "tola"
      ? tolaToGrams(silver.weight)
      : sanitizeNonNegativeNumber(silver.weight)
    : 0;

  const businessTotal = calculateBusinessTotal(business);
  const investmentTotal = calculateInvestmentTotal(business);

  const totalZakatableWealth =
    cashTotal + goldTotal + silverTotal + businessTotal + investmentTotal;

  const eligibleDebtsTotal = calculateEligibleDebts(debts);
  const netZakatableWealth = calculateNetZakatableWealth(
    totalZakatableWealth,
    eligibleDebtsTotal
  );

  const silverNisabPKR = calculateSilverNisab(rates.silverPerGram);
  const goldNisabPKR = calculateGoldNisab(rates.gold24kPerGram);
  const selectedNisabPKR =
    basicInfo.nisabMethod === "gold" ? goldNisabPKR : silverNisabPKR;

  const meetsNisab =
    selectedNisabPKR > 0 && netZakatableWealth >= selectedNisabPKR;
  const meetsHawl = basicInfo.hawlAndNisabStatus !== "no";

  const isEligibleForZakat = meetsNisab && meetsHawl;

  let ineligibilityReason: string | null = null;
  if (!meetsHawl) {
    ineligibilityReason =
      "Your qualifying wealth has not yet completed the required Islamic lunar year (Hawl). Zakat becomes obligatory once wealth remains at or above Nisab for one full lunar year.";
  } else if (!meetsNisab) {
    ineligibilityReason =
      netZakatableWealth === 0
        ? "Your net zakatable wealth is currently PKR 0, which is below the selected Nisab threshold."
        : "Your net zakatable wealth is below the selected Nisab threshold, so Zakat is not obligatory on this amount.";
  }

  const zakatPayable = isEligibleForZakat
    ? netZakatableWealth * ZAKAT_RATE
    : 0;

  const hasApproximateWeights =
    goldItems.some(
      (item) =>
        item.weightType === "approximate" &&
        sanitizeNonNegativeNumber(item.weight) > 0
    ) ||
    (silver.ownsSilver &&
      silver.weightType === "approximate" &&
      sanitizeNonNegativeNumber(silver.weight) > 0);

  return {
    cashAndBankTotal,
    foreignCurrencyTotal,
    prizeBondsAndReceivablesTotal,
    cashTotal,
    goldTotal,
    goldTotalGrams,
    silverTotal,
    silverTotalGrams,
    businessTotal,
    investmentTotal,
    totalZakatableWealth,
    eligibleDebtsTotal,
    netZakatableWealth,
    silverNisabPKR,
    goldNisabPKR,
    selectedNisabPKR,
    meetsNisab,
    meetsHawl,
    isEligibleForZakat,
    ineligibilityReason,
    zakatPayable,
    hasApproximateWeights,
    excludedDoubtfulLoans,
  };
}

/**
 * Helper to keep per-gram and per-tola rates synchronized.
 */
export function syncRatesFromPerGram(
  perGram: number
): { perGram: number; perTola: number } {
  const safeGram = sanitizeNonNegativeNumber(perGram);
  return {
    perGram: Math.round(safeGram * 100) / 100,
    perTola: Math.round(safeGram * TOLA_TO_GRAMS),
  };
}

export function syncRatesFromPerTola(
  perTola: number
): { perGram: number; perTola: number } {
  const safeTola = sanitizeNonNegativeNumber(perTola);
  return {
    perGram: Math.round((safeTola / TOLA_TO_GRAMS) * 100) / 100,
    perTola: Math.round(safeTola),
  };
}

export const DEFAULT_MARKET_RATES: MarketRates = {
  gold24kPerGram: 33082,
  gold24kPerTola: 385857,
  silverPerGram: 410,
  silverPerTola: 4782,
  usdToPkr: 277,
  lastUpdated: null,
  sourceLabel: "Default reference rates (editable)",
  isManualOverride: false,
};

export function createDefaultCalculatorState(): ZakatCalculatorState {
  return {
    mode: "all",
    guidedStep: 0,
    rates: { ...DEFAULT_MARKET_RATES },
    basicInfo: {
      calculatingFor: "self",
      reachedZakatDate: "yes",
      hawlAndNisabStatus: "yes",
      zakatDateType: "today",
      preferredZakatDate: "",
      nisabMethod: "silver",
      methodology: "hanafi",
    },
    cash: {
      cashAtHome: 0,
      bankSavings: 0,
      bankCurrent: 0,
      foreignCurrencies: [],
      prizeBonds: 0,
      committeeMoney: 0,
      loansGivenAmount: 0,
      loansRecoverability: "expected",
    },
    goldItems: [
      {
        id: "gold-default-1",
        label: "Gold Jewelry",
        karat: 22,
        weight: 0,
        unit: "tola",
        weightType: "approximate",
      },
    ],
    silver: {
      ownsSilver: false,
      weight: 0,
      unit: "tola",
      weightType: "approximate",
    },
    business: {
      hasBusinessStock: false,
      businessStockValue: 0,
      businessStockNote: "",
      hasInvestments: false,
      investmentMarketValue: 0,
      investmentType: "trading",
      investmentQuantity: 0,
      investmentUnitPrice: 0,
    },
    debts: {
      loanInstallmentsDue: 0,
      unpaidUtilityBills: 0,
      borrowedMoneyDue: 0,
      otherImmediateDebts: 0,
    },
  };
}
