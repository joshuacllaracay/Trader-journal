"use client";

import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useTradeStore } from "@/store/trade-store";
import { TradeDialog } from "../trade-dialog";

export function DayCell({ date }: { date: Date }) {
  const dateKey = format(date, "yyyy-MM-dd");
  const trade = useTradeStore((s) => s.trades[dateKey]);

  return (
    <TradeDialog date={dateKey}>
      <div
        className={cn(
          "h-20 rounded-md border p-2 text-sm cursor-pointer transition flex flex-col justify-between",
          !trade && "bg-background",

          trade?.result === "win" &&
          "bg-green-500/15 border-green-500/40 text-green-300",

          trade?.result === "loss" &&
          "bg-red-500/15 border-red-500/40 text-red-300"
        )}
      >

        <span className="font-medium">{format(date, "d")}</span>
        {trade && (
          <div className="mt-1 space-y-0.5">
            {/* ✅ PAIR ABOVE VALUE */}
            {trade.pair && (
              <div className="text-[11px] font-medium opacity-80">
                {trade.pair}
              </div>
            )}

            <div className="text-xs font-semibold">
              {trade.result === "win" ? "+" : "-"}$
              {trade.amount}
            </div>
          </div>
        )}
      </div>
    </TradeDialog>
  );
}
