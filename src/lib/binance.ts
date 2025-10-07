export type MarketSymbol = `${Uppercase<string>}${Uppercase<string>}`;

export type NormalizedTicker = {
  symbol: string;
  baseAsset: string;
  quoteAsset: string;
  lastPrice: number;
  priceChangePercent: number;
  highPrice: number;
  lowPrice: number;
  volume: number;
  quoteVolume: number;
  updatedAt: number;
};

export type RestTickerPayload = {
  symbol: string;
  lastPrice: string;
  priceChangePercent: string;
  highPrice: string;
  lowPrice: string;
  volume: string;
  quoteVolume: string;
  closeTime: number;
};

export type StreamTickerPayload = {
  s: string; // symbol
  c: string; // last price
  P: string; // price change percent
  h: string; // high price
  l: string; // low price
  v: string; // volume
  q: string; // quote volume
  E: number; // event time
};


export type BinanceStreamMessage = {
  stream: string;
  data: StreamTickerPayload;
};
