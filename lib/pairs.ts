export type MarketType = "forex" | "futures" | "indices";

export type TradingPair = {
  label: string;
  value: string;
  market: MarketType;
};

export const TRADING_PAIRS: TradingPair[] = [
  // Forex (Top pairs)
  { label: "EUR / USD", value: "EURUSD", market: "forex" },
  { label: "GBP / USD", value: "GBPUSD", market: "forex" },
  { label: "USD / JPY", value: "USDJPY", market: "forex" },
  { label: "AUD / USD", value: "AUDUSD", market: "forex" },
  { label: "USD / CHF", value: "USDCHF", market: "forex" },
  { label: "NZD / USD", value: "NZDUSD", market: "forex" },
  { label: "EUR / GBP", value: "EURGBP", market: "forex" },
  { label: "EUR / JPY", value: "EURJPY", market: "forex" },
  { label: "GBP / JPY", value: "GBPJPY", market: "forex" },
  { label: "USD / CAD", value: "USDCAD", market: "forex" },

  // Futures
  { label: "ES (S&P 500)", value: "ES", market: "futures" },
  { label: "NQ (Nasdaq)", value: "NQ", market: "futures" },
  { label: "YM (Dow)", value: "YM", market: "futures" },
  { label: "CL (Crude Oil)", value: "CL", market: "futures" },
  { label: "GC (Gold)", value: "GC", market: "futures" },

  // Indices
  { label: "S&P 500", value: "SPX", market: "indices" },
  { label: "Nasdaq 100", value: "NDX", market: "indices" },
  { label: "Dow Jones", value: "DJI", market: "indices" },
  { label: "DAX", value: "DAX", market: "indices" },
  { label: "FTSE 100", value: "FTSE", market: "indices" },
];
