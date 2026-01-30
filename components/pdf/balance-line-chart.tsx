"use client";

import { useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import { useTradeStore } from "@/store/trade-store";
import { format } from "date-fns";

export function BalanceLineChart() {
  const transactions = useTradeStore((s) => s.transactions);

  const data = useMemo(() => {
    let running = 0;

    return [...transactions]
      .reverse()
      .map((t) => {
        running += t.amount;
        return {
          date: format(new Date(t.date), "MM/dd"),
          balance: running,
        };
      });
  }, [transactions]);

  if (!data.length) {
    return (
      <p className="text-sm text-muted-foreground">
        No balance data available
      </p>
    );
  }

  return (
    <div>
      <h3 className="font-semibold mb-2">Balance Over Time</h3>

      <LineChart width={280} height={180} data={data}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="balance"
          stroke="#22c55e"
          strokeWidth={2}
        />
      </LineChart>
    </div>
  );
}
