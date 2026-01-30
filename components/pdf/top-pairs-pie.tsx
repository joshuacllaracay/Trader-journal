"use client";

import { useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { useTradeStore } from "@/store/trade-store";

const COLORS = ["#22c55e", "#3b82f6", "#f59e0b"];

export function TopPairsPieChart() {
  // ✅ SAFE selector (no Object.values here)
  const tradesMap = useTradeStore((s) => s.trades);

  // ✅ derive with useMemo
  const data = useMemo(() => {
    const stats: Record<string, number> = {};

    Object.values(tradesMap).forEach((trade) => {
      if (!trade.pair) return;
      stats[trade.pair] = (stats[trade.pair] ?? 0) + 1;
    });

    return Object.entries(stats)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 3);
  }, [tradesMap]);

  if (!data.length) {
    return (
      <p className="text-sm text-muted-foreground">
        No trade data available
      </p>
    );
  }

  return (
    <div>
      <h3 className="font-semibold mb-2">Top 3 Trading Pairs</h3>

      <PieChart width={260} height={260}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={90}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}
