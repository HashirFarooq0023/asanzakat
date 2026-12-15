import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  TOLA_TO_GRAMS,
  GOLD_24K,
  GOLD_23K,
  GOLD_22K,
  GOLD_21K,
  GOLD_20K,
  GOLD_18K,
  SILVER_NISAB_TOLA,
  GOLD_NISAB_TOLA,
  ZAKAT_RATE,
  tolaToGrams,
  gramsToTola,
  convertCurrencyToPKR,
  calculateGoldValue,
  calculateSilverValue,
  calculateSilverNisab,
  calculateGoldNisab,
  calculateCashTotal,
  calculateGoldTotal,
  calculateSilverTotal,
  calculateBusinessTotal,
  calculateInvestmentTotal,
  calculateEligibleDebts,
  calculateNetZakatableWealth,
  calculateZakat,
  syncRatesFromPerGram,
  syncRatesFromPerTola,
  createDefaultCalculatorState,
} from "@/lib/zakatCalculator";
import { loadCalculatorState, saveCalculatorState, STORAGE_KEY } from "@/lib/storage";

describe("Zakat Constants & Unit Conversions", () => {
  it("uses exact Pakistan Tola to Grams conversion", () => {
    expect(TOLA_TO_GRAMS).toBe(11.6638);
    expect(tolaToGrams(1)).toBeCloseTo(11.6638, 4);
    expect(tolaToGrams(0.5)).toBeCloseTo(5.8319, 4);
    expect(tolaToGrams(2.5)).toBeCloseTo(29.1595, 4);
    expect(gramsToTola(11.6638)).toBeCloseTo(1, 6);
    expect(gramsToTola(23.3276)).toBeCloseTo(2, 6);
  });

  it("handles negative or invalid weights safely", () => {
    expect(tolaToGrams(-5)).toBe(0);
    expect(gramsToTola(NaN)).toBe(0);
    expect(convertCurrencyToPKR(-100, 277)).toBe(0);
  });

  it("has accurate karat purity constants", () => {
    expect(GOLD_24K).toBe(1);
    expect(GOLD_23K).toBeCloseTo(23 / 24, 6);
    expect(GOLD_22K).toBeCloseTo(22 / 24, 6);
    expect(GOLD_21K).toBeCloseTo(21 / 24, 6);
    expect(GOLD_20K).toBeCloseTo(20 / 24, 6);
    expect(GOLD_18K).toBeCloseTo(18 / 24, 6);
    expect(SILVER_NISAB_TOLA).toBe(52.5);
    expect(GOLD_NISAB_TOLA).toBe(7.5);
    expect(ZAKAT_RATE).toBe(0.025);
  });
});

describe("Gold Calculations (All Purities, Custom Karat, Tola & Grams)", () => {
  const rate24kPerGram = 33082;

  it("calculates 24K gold in tola and grams accurately", () => {
    // 1 tola 24K = 11.6638 * 33082 = 385,861.8316
    expect(calculateGoldValue(1, "tola", 24, rate24kPerGram)).toBeCloseTo(
      11.6638 * 33082,
      2
    );
    // 10 grams 24K = 10 * 33082 = 330,820
    expect(calculateGoldValue(10, "grams", 24, rate24kPerGram)).toBe(330820);
  });

  it("calculates 23K gold specifically", () => {
    // 5 grams of 23K = 5 * 33082 * (23/24)
    const expected = 5 * 33082 * (23 / 24);
    expect(calculateGoldValue(5, "grams", 23, rate24kPerGram)).toBeCloseTo(
      expected,
      2
    );
  });

  it("calculates 22K gold specifically (common Pakistani jewelry)", () => {
    // 1 tola of 22K = 11.6638 * 33082 * (22/24)
    const expected = 11.6638 * 33082 * (22 / 24);
    expect(calculateGoldValue(1, "tola", 22, rate24kPerGram)).toBeCloseTo(
      expected,
      2
    );
  });

  it("calculates 21K, 20K, 18K, and custom karat values", () => {
    expect(calculateGoldValue(10, "grams", 21, rate24kPerGram)).toBeCloseTo(
      10 * 33082 * (21 / 24),
      2
    );
    expect(calculateGoldValue(10, "grams", 20, rate24kPerGram)).toBeCloseTo(
      10 * 33082 * (20 / 24),
      2
    );
    expect(calculateGoldValue(10, "grams", 18, rate24kPerGram)).toBeCloseTo(
      10 * 33082 * (18 / 24),
      2
    );
    // Custom karat: 14K
    expect(calculateGoldValue(10, "grams", 14, rate24kPerGram)).toBeCloseTo(
      10 * 33082 * (14 / 24),
      2
    );
  });

  it("combines multiple gold items of different purities and units", () => {
    const items = [
      {
        id: "1",
        label: "22K Necklace",
        karat: 22,
        weight: 1,
        unit: "tola" as const,
        weightType: "approximate" as const,
      },
      {
        id: "2",
        label: "23K Ring",
        karat: 23,
        weight: 5.5,
        unit: "grams" as const,
        weightType: "exact" as const,
      },
      {
        id: "3",
        label: "24K Biscuit",
        karat: 24,
        weight: 0.25,
        unit: "tola" as const,
        weightType: "exact" as const,
      },
    ];

    const expected =
      1 * 11.6638 * rate24kPerGram * (22 / 24) +
      5.5 * rate24kPerGram * (23 / 24) +
      0.25 * 11.6638 * rate24kPerGram;

    expect(calculateGoldTotal(items, rate24kPerGram)).toBeCloseTo(expected, 2);
  });
});

describe("Silver & Nisab Calculations", () => {
  const silverPerGram = 410;
  const goldPerGram = 33082;

  it("calculates silver value in tola and grams", () => {
    expect(calculateSilverValue(10, "grams", silverPerGram)).toBe(4100);
    expect(calculateSilverValue(2, "tola", silverPerGram)).toBeCloseTo(
      2 * 11.6638 * 410,
      2
    );
  });

  it("calculates Silver Nisab (52.5 tola) and Gold Nisab (7.5 tola)", () => {
    expect(calculateSilverNisab(silverPerGram)).toBeCloseTo(
      52.5 * 11.6638 * 410,
      2
    );
    expect(calculateGoldNisab(goldPerGram)).toBeCloseTo(
      7.5 * 11.6638 * 33082,
      2
    );
  });

  it("returns 0 silver total if user does not own silver", () => {
    expect(
      calculateSilverTotal(
        { ownsSilver: false, weight: 50, unit: "tola", weightType: "exact" },
        silverPerGram
      )
    ).toBe(0);
  });
});

describe("Cash, Foreign Currency, Business, Investments & Debts", () => {
  it("converts foreign currencies and totals cash accurately", () => {
    const total = calculateCashTotal({
      cashAtHome: 50000,
      bankSavings: 200000,
      bankCurrent: 100000,
      foreignCurrencies: [
        { id: "1", currency: "USD", amount: 1000, rateToPKR: 277 },
        { id: "2", currency: "SAR", amount: 500, rateToPKR: 74 },
      ],
      prizeBonds: 40000,
      committeeMoney: 60000,
      loansGivenAmount: 50000,
      loansRecoverability: "expected",
    });

    // 50000 + 200000 + 100000 + 277000 + 37000 + 40000 + 60000 + 50000 = 814,000
    expect(total).toBe(814000);
  });

  it("excludes doubtful or unsure loans given to others", () => {
    const total = calculateCashTotal({
      cashAtHome: 100000,
      bankSavings: 0,
      bankCurrent: 0,
      foreignCurrencies: [],
      prizeBonds: 0,
      committeeMoney: 0,
      loansGivenAmount: 200000,
      loansRecoverability: "doubtful",
    });
    expect(total).toBe(100000);
  });

  it("calculates business stock, investments, and eligible debts", () => {
    expect(
      calculateBusinessTotal({
        hasBusinessStock: true,
        businessStockValue: 500000,
        hasInvestments: false,
        investmentMarketValue: 0,
        investmentType: "trading",
      })
    ).toBe(500000);

    expect(
      calculateInvestmentTotal({
        hasBusinessStock: false,
        businessStockValue: 0,
        hasInvestments: true,
        investmentMarketValue: 0,
        investmentType: "trading",
        investmentQuantity: 1000,
        investmentUnitPrice: 120,
      })
    ).toBe(120000);

    expect(
      calculateEligibleDebts({
        loanInstallmentsDue: 25000,
        unpaidUtilityBills: 15000,
        borrowedMoneyDue: 60000,
        otherImmediateDebts: 10000,
      })
    ).toBe(110000);
  });

  it("never produces negative net zakatable wealth", () => {
    expect(calculateNetZakatableWealth(100000, 250000)).toBe(0);
  });
});

describe("Full End-to-End Zakat Scenarios", () => {
  it("calculates 2.5% Zakat for a realistic Pakistani household above Silver Nisab", () => {
    const state = createDefaultCalculatorState();
    state.cash.cashAtHome = 100000;
    state.cash.bankSavings = 400000;
    state.goldItems = [
      {
        id: "g1",
        label: "22K Bangles",
        karat: 22,
        weight: 2,
        unit: "tola",
        weightType: "approximate",
      },
    ];
    state.debts.unpaidUtilityBills = 20000;

    const result = calculateZakat(state);
    const expectedGold = 2 * 11.6638 * 33082 * (22 / 24);
    const expectedNet = 500000 + expectedGold - 20000;

    expect(result.meetsNisab).toBe(true);
    expect(result.isEligibleForZakat).toBe(true);
    expect(result.hasApproximateWeights).toBe(true);
    expect(result.netZakatableWealth).toBeCloseTo(expectedNet, 2);
    expect(result.zakatPayable).toBeCloseTo(expectedNet * 0.025, 2);
  });

  it("returns 0 Zakat with clear reason when wealth is below Nisab", () => {
    const state = createDefaultCalculatorState();
    state.cash.cashAtHome = 50000; // Silver Nisab is ~251,063 PKR
    state.goldItems = [];

    const result = calculateZakat(state);
    expect(result.meetsNisab).toBe(false);
    expect(result.isEligibleForZakat).toBe(false);
    expect(result.zakatPayable).toBe(0);
    expect(result.ineligibilityReason).toContain("below the selected Nisab");
  });

  it("returns 0 Zakat with clear reason when Hawl is not completed", () => {
    const state = createDefaultCalculatorState();
    state.basicInfo.hawlAndNisabStatus = "no";
    state.cash.bankSavings = 1000000;

    const result = calculateZakat(state);
    expect(result.meetsHawl).toBe(false);
    expect(result.isEligibleForZakat).toBe(false);
    expect(result.zakatPayable).toBe(0);
    expect(result.ineligibilityReason).toContain("lunar year (Hawl)");
  });

  it("updates Nisab and Zakat immediately when market rates change", () => {
    const state = createDefaultCalculatorState();
    state.cash.bankSavings = 300000;
    state.goldItems = [];

    const before = calculateZakat(state);
    expect(before.meetsNisab).toBe(true);

    // Suppose silver rate increases sharply to PKR 600/gram (Nisab ~367,410)
    const synced = syncRatesFromPerGram(600);
    state.rates.silverPerGram = synced.perGram;
    state.rates.silverPerTola = synced.perTola;

    const after = calculateZakat(state);
    expect(after.meetsNisab).toBe(false);
    expect(after.zakatPayable).toBe(0);
  });

  it("synchronizes per-gram and per-tola rates accurately", () => {
    const fromTola = syncRatesFromPerTola(385857);
    expect(fromTola.perGram).toBeCloseTo(33081.59, 1);
    const fromGram = syncRatesFromPerGram(410);
    expect(fromGram.perTola).toBe(4782);
  });
});

describe("LocalStorage Persistence & Recovery", () => {
  beforeEach(() => {
    const store: Record<string, string> = {};
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (k: string) => store[k] ?? null,
        setItem: (k: string, v: string) => {
          store[k] = v;
        },
        removeItem: (k: string) => {
          delete store[k];
        },
      },
    });
  });

  it("saves and restores calculator state", () => {
    const state = createDefaultCalculatorState();
    state.cash.cashAtHome = 75000;
    state.basicInfo.nisabMethod = "gold";
    saveCalculatorState(state);

    const loaded = loadCalculatorState();
    expect(loaded.cash.cashAtHome).toBe(75000);
    expect(loaded.basicInfo.nisabMethod).toBe("gold");
  });

  it("recovers gracefully from corrupted LocalStorage JSON", () => {
    window.localStorage.setItem(STORAGE_KEY, "{not-valid-json");
    const loaded = loadCalculatorState();
    expect(loaded.basicInfo.nisabMethod).toBe("silver");
    expect(loaded.rates.gold24kPerGram).toBe(33082);
  });
});
