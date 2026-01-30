"use client";

import { PieChart, Pie, Cell } from "recharts";
import { useTradeStore } from "@/store/trade-store";

export function BalancePie() {
  const transactions = useTradeStore((s) => s.transactions);

  const profit = transactions
    .filter((t) => t.amount > 0)
    .reduce((a, b) => a + b.amount, 0);

  const loss = Math.abs(
    transactions
      .filter((t) => t.amount < 0)
      .reduce((a, b) => a + b.amount, 0)
  );

  const data = [
    { name: "Profit", value: profit },
    { name: "Loss", value: loss },
  ];

  return (
    <div className="flex justify-center">
      <PieChart width={160} height={160}>
        <Pie
          data={data}
          innerRadius={50}
          outerRadius={70}
          dataKey="value"
          stroke="none"
        >
          <Cell fill="#22c55e" />
          <Cell fill="#ef4444" />
        </Pie>
      </PieChart>
    </div>
  );
}
