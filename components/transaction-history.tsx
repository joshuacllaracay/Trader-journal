"use client";

import { useTradeStore } from "@/store/trade-store";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export function TransactionHistory() {
  const transactions = useTradeStore((s) => s.transactions);

  return (
    <div className="space-y-2">
      <h4 className="text-sm text-muted-foreground">
        Transaction History
      </h4>

      <div className="space-y-1 max-h-48 overflow-y-auto pr-3">
        {transactions.map((tx) => {
          const dateObj = new Date(tx.date);

          const day = format(dateObj, "EEE"); // Thu
          const shortDate = format(dateObj, "M/d/yy"); // 1/29/26

          return (
            <div
              key={tx.id}
              className="flex justify-between text-sm"
            >
              <span className="text-muted-foreground">
                {day} · {shortDate}
                {tx.pair && (
                  <span className="ml-1 text-foreground">
                    · {tx.pair}
                  </span>
                )}
              </span>

              <span
                className={cn(
                  "font-medium tabular-nums",
                  tx.amount >= 0
                    ? "text-green-400"
                    : "text-red-400"
                )}
              >
                {tx.amount >= 0 ? "+" : "-"}$
                {Math.abs(tx.amount)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
