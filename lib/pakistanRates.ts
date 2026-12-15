import type { MarketRates } from "@/types/zakat";
import { DEFAULT_MARKET_RATES, TOLA_TO_GRAMS } from "./zakatCalculator";

export interface RatesApiResponse {
  rates: MarketRates;
  isLive: boolean;
  message: string;
}

export const COMMON_CURRENCIES: {
  code: string;
  label: string;
  defaultRate: number;
}[] = [
  { code: "USD", label: "US Dollar (USD)", defaultRate: 277 },
  { code: "GBP", label: "British Pound (GBP)", defaultRate: 350 },
  { code: "EUR", label: "Euro (EUR)", defaultRate: 295 },
  { code: "AED", label: "UAE Dirham (AED)", defaultRate: 75.4 },
  { code: "SAR", label: "Saudi Riyal (SAR)", defaultRate: 73.8 },
];

export function buildRatesFromBase(
  gold24kPerGram: number,
  silverPerGram: number,
  usdToPkr: number,
  sourceLabel: string,
  lastUpdated: string | null
): MarketRates {
  return {
    gold24kPerGram: Math.round(gold24kPerGram),
    gold24kPerTola: Math.round(gold24kPerGram * TOLA_TO_GRAMS),
    silverPerGram: Math.round(silverPerGram),
    silverPerTola: Math.round(silverPerGram * TOLA_TO_GRAMS),
    usdToPkr: Math.round(usdToPkr * 100) / 100,
    lastUpdated,
    sourceLabel,
    isManualOverride: false,
  };
}

export function getFallbackRatesResponse(): RatesApiResponse {
  return {
    rates: { ...DEFAULT_MARKET_RATES },
    isLive: false,
    message:
      "Using editable default reference rates. Please confirm with your local jeweler.",
  };
}
