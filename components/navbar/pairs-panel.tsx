"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTradeStore } from "@/store/trade-store";

const PAIRS = {
  Forex: [
    "EUR / USD",
    "GBP / USD",
    "USD / JPY",
    "AUD / USD",
    "USD / CHF",
    "NZD / USD",
    "EUR / GBP",
    "EUR / JPY",
    "GBP / JPY",
    "USD / CAD",
  ],
  Futures: [
    "ES (S&P 500)",
    "NQ (Nasdaq)",
    "YM (Dow)",
    "CL (Crude Oil)",
    "GC (Gold)",
  ],
  Indices: ["S&P 500", "Nasdaq 100", "Dow Jones", "DAX", "FTSE 100"],
};

export function PairsPanel() {
  const favorites = useTradeStore((s) => s.favorites);
  const toggleFavorite = useTradeStore((s) => s.toggleFavorite);

  return (
    <div className="absolute top-14 left-1/2 -translate-x-1/2 w-64 rounded-lg border bg-background p-2 shadow-lg">
      {Object.entries(PAIRS).map(([group, pairs]) => (
        <div key={group} className="mb-2">
          <div className="px-2 py-1 text-xs font-semibold text-muted-foreground">
            {group}
          </div>

          {pairs.map((pair) => {
            const fav = favorites.includes(pair);

            return (
              <button
                key={pair}
                onClick={() => toggleFavorite(pair)}
                className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-muted"
              >
                <Star
                  className={cn(
                    "h-4 w-4 transition",
                    fav
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-muted-foreground"
                  )}
                />
                <span>{pair}</span>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
