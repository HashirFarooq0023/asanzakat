import { NextResponse } from "next/server";
import {
  buildRatesFromBase,
  getFallbackRatesResponse,
  type RatesApiResponse,
} from "@/lib/pakistanRates";
import { DEFAULT_MARKET_RATES } from "@/lib/zakatCalculator";

interface CachedRates {
  data: RatesApiResponse;
  expiresAt: number;
}

let cachedRates: CachedRates | null = null;
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

export async function GET() {
  const now = Date.now();
  if (cachedRates && now < cachedRates.expiresAt) {
    return NextResponse.json(cachedRates.data);
  }

  try {
    // Attempt to fetch live USD -> PKR exchange rate with a short timeout
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    const fxRes = await fetch("https://open.er-api.com/v6/latest/USD", {
      signal: controller.signal,
      next: { revalidate: 3600 },
    });
    clearTimeout(timeout);

    if (!fxRes.ok) {
      throw new Error("FX API unavailable");
    }

    const fxJson = (await fxRes.json()) as {
      result?: string;
      rates?: Record<string, number>;
    };

    const usdToPkr =
      fxJson?.result === "success" && typeof fxJson?.rates?.PKR === "number"
        ? fxJson.rates.PKR
        : null;

    if (!usdToPkr) {
      throw new Error("PKR rate missing");
    }

    // Gold/silver local sarafa rates vary by city; scale reference rates only for USD/PKR
    // and clearly label that gold/silver remain editable reference rates while USD/PKR is live.
    const ratio = usdToPkr / DEFAULT_MARKET_RATES.usdToPkr;
    const estimatedGoldPerGram = Math.round(
      DEFAULT_MARKET_RATES.gold24kPerGram * ratio
    );
    const estimatedSilverPerGram = Math.round(
      DEFAULT_MARKET_RATES.silverPerGram * ratio
    );

    const responseData: RatesApiResponse = {
      rates: buildRatesFromBase(
        estimatedGoldPerGram,
        estimatedSilverPerGram,
        usdToPkr,
        "Live USD/PKR exchange rate · Reference bullion rates (confirm with local jeweler)",
        new Date().toISOString()
      ),
      isLive: true,
      message:
        "USD to PKR rate updated. Please verify local gold and silver rates with your city sarafa/jeweler.",
    };

    cachedRates = {
      data: responseData,
      expiresAt: now + CACHE_TTL_MS,
    };

    return NextResponse.json(responseData);
  } catch {
    return NextResponse.json(getFallbackRatesResponse());
  }
}
