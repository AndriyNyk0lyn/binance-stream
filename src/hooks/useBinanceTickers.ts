import { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import useWebSocket, { ReadyState } from "react-use-websocket";

import {
  type BinanceStreamMessage,
  type NormalizedTicker,
  type RestTickerPayload,
} from "@/lib/binance";
import { resolveDirection } from "@/helpers/resolveDirection";
import {
  formatDisplaySymbol,
  parseRestTicker,
  mergeStreamTicker,
} from "@/helpers/formatters";
import { DEFAULT_SYMBOLS } from "@/components/constants/defaults";
import { BINANCE_SOCKET_URL } from "@/config/urls";
import { BINANCE_API_BASE } from "@/config/urls";

export type UseBinanceTickersOptions = {
  symbols?: string[];
  autoReconnect?: boolean;
};

export type TickerViewModel = NormalizedTicker & {
  displaySymbol: string;
  direction: "up" | "down" | "flat";
};

const useBinanceTickers = ({
  symbols = DEFAULT_SYMBOLS,
  autoReconnect = true,
}: UseBinanceTickersOptions = {}) => {
  const [tickers, setTickers] = useState<Record<string, TickerViewModel>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const previousPrices = useRef<Record<string, number>>({});

  const streamQuery = useMemo(
    () => symbols.map((symbol) => `${symbol.toLowerCase()}@ticker`).join("/"),
    [symbols]
  );

  const { readyState } = useWebSocket(
    `${BINANCE_SOCKET_URL}?streams=${streamQuery}`,
    {
      share: false,
      shouldReconnect: () => autoReconnect,
      onOpen: () => {
        setError(null);
      },
      onError: () => {
        setError("WebSocket connection error");
      },
      onMessage: (event) => {
        try {
          const parsed = JSON.parse(event.data) as
            | BinanceStreamMessage
            | { result?: unknown }
            | { error?: unknown };

          if (!("data" in parsed) || !parsed.data) {
            return;
          }

          const { data } = parsed;

          setTickers((current) => {
            const existing = current[data.s];
            const updated = mergeStreamTicker(data, existing);
            const direction = resolveDirection(
              previousPrices.current[data.s],
              updated.lastPrice
            );

            previousPrices.current[data.s] = updated.lastPrice;

            return {
              ...current,
              [data.s]: {
                ...updated,
                displaySymbol: formatDisplaySymbol(updated.symbol),
                direction,
              },
            };
          });
        } catch (parseError) {
          console.error("Failed to parse Binance stream message", parseError);
        }
      },
    }
  );

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    async function bootstrap() {
      setIsLoading(true);
      previousPrices.current = {};
      setTickers({});

      try {
        if (symbols.length === 0) {
          setError(null);
          return;
        }

        const response = await axios.get<RestTickerPayload[]>(
          `${BINANCE_API_BASE}/api/v3/ticker/24hr`,
          {
            params: {
              symbols: JSON.stringify(symbols),
            },
            signal: controller.signal,
          }
        );

        if (!isMounted) return;

        const initialTickers = response.data
          .map((payload) => parseRestTicker(payload))
          .reduce<Record<string, TickerViewModel>>((acc, ticker) => {
            previousPrices.current[ticker.symbol] = ticker.lastPrice;
            acc[ticker.symbol] = {
              ...ticker,
              displaySymbol: formatDisplaySymbol(ticker.symbol),
              direction: "flat",
            };
            return acc;
          }, {});

        setTickers(initialTickers);
        setError(null);
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error(err);
          setError(
            err instanceof Error ? err.message : "Failed to load tickers"
          );
          setTickers({});
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    bootstrap();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [symbols]);

  const list = useMemo(
    () =>
      Object.values(tickers).sort((a, b) => a.symbol.localeCompare(b.symbol)),
    [tickers]
  );

  return {
    tickers: list,
    isLoading,
    error,
    isConnected: readyState === ReadyState.OPEN,
  };
};

export default useBinanceTickers;