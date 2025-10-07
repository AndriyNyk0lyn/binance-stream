import {
  type NormalizedTicker,
  type RestTickerPayload,
  type StreamTickerPayload,
} from "@/lib/binance";
import { DEFAULT_QUOTE_ASSETS } from "../components/constants/defaults";

export function formatPercent(value: number, precision = 2) {
  const formatted = value.toFixed(precision);
  return `${value >= 0 ? "+" : ""}${formatted}%`;
}

export function formatCurrency(value: number, precision = 2) {
  if (!Number.isFinite(value)) return "-";
  if (value >= 1000) {
    return value.toLocaleString(undefined, {
      maximumFractionDigits: precision,
    });
  }
  return value.toFixed(precision);
}

export function formatDisplaySymbol(symbol: string) {
  const { baseAsset, quoteAsset } = splitSymbol(symbol);
  return `${baseAsset} / ${quoteAsset}`;
}

export function splitSymbol(symbol: string) {
  for (const quote of DEFAULT_QUOTE_ASSETS) {
    if (symbol.endsWith(quote)) {
      return {
        baseAsset: symbol.slice(0, symbol.length - quote.length),
        quoteAsset: quote,
      } as const;
    }
  }

  const midpoint = Math.max(3, Math.floor(symbol.length / 2));
  return {
    baseAsset: symbol.slice(0, midpoint),
    quoteAsset: symbol.slice(midpoint),
  } as const;
}

export function parseRestTicker(payload: RestTickerPayload): NormalizedTicker {
  const { baseAsset, quoteAsset } = splitSymbol(payload.symbol);

  return {
    symbol: payload.symbol,
    baseAsset,
    quoteAsset,
    lastPrice: Number(payload.lastPrice),
    priceChangePercent: Number(payload.priceChangePercent),
    highPrice: Number(payload.highPrice),
    lowPrice: Number(payload.lowPrice),
    volume: Number(payload.volume),
    quoteVolume: Number(payload.quoteVolume),
    updatedAt: payload.closeTime,
  };
}

export function mergeStreamTicker(
  update: StreamTickerPayload,
  current?: NormalizedTicker
): NormalizedTicker {
  const { baseAsset, quoteAsset } = splitSymbol(update.s);

  return {
    ...current,
    symbol: update.s,
    baseAsset,
    quoteAsset,
    lastPrice: Number(update.c),
    priceChangePercent: Number(update.P),
    highPrice: Number(update.h),
    lowPrice: Number(update.l),
    volume: Number(update.v),
    quoteVolume: Number(update.q),
    updatedAt: update.E,
  };
}
