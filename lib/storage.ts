import type { ZakatCalculatorState } from "@/types/zakat";
import { createDefaultCalculatorState } from "./zakatCalculator";

export const STORAGE_KEY = "asanzakat_calculator_state_v1";

/**
 * Safely loads the calculator state from LocalStorage.
 * Never accesses window.localStorage during SSR and recovers gracefully from corrupted data.
 */
export function loadCalculatorState(): ZakatCalculatorState {
  const defaults = createDefaultCalculatorState();
  if (typeof window === "undefined") {
    return defaults;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;

    const parsed = JSON.parse(raw) as Partial<ZakatCalculatorState>;
    if (!parsed || typeof parsed !== "object") {
      return defaults;
    }

    return {
      mode: parsed.mode === "guided" ? "guided" : "all",
      guidedStep:
        typeof parsed.guidedStep === "number" && parsed.guidedStep >= 0
          ? parsed.guidedStep
          : 0,
      rates: { ...defaults.rates, ...(parsed.rates ?? {}) },
      basicInfo: { ...defaults.basicInfo, ...(parsed.basicInfo ?? {}) },
      cash: {
        ...defaults.cash,
        ...(parsed.cash ?? {}),
        foreignCurrencies: Array.isArray(parsed.cash?.foreignCurrencies)
          ? parsed.cash.foreignCurrencies
          : defaults.cash.foreignCurrencies,
      },
      goldItems:
        Array.isArray(parsed.goldItems) && parsed.goldItems.length > 0
          ? parsed.goldItems
          : defaults.goldItems,
      silver: { ...defaults.silver, ...(parsed.silver ?? {}) },
      business: { ...defaults.business, ...(parsed.business ?? {}) },
      debts: { ...defaults.debts, ...(parsed.debts ?? {}) },
    };
  } catch {
    return defaults;
  }
}

/**
 * Safely persists the calculator state to LocalStorage.
 */
export function saveCalculatorState(state: ZakatCalculatorState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

/**
 * Clears saved calculator state from LocalStorage.
 */
export function clearCalculatorState(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
