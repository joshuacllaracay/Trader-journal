"use client";

import { useTradeStore } from "@/store/trade-store";
import { AddBalanceDialog } from "./add-balance-dialog";
import { cn } from "@/lib/utils";

export function AccountSummaryHeader() {
    const balance = useTradeStore((s) => s.balance);
    const addBalance = useTradeStore((s) => s.addBalance);

    return (
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm text-muted-foreground">
                    Account Balance
                </p>
                <p
                    className={cn(
                        "text-2xl font-bold",
                        balance >= 0 ? "text-green-400" : "text-red-400"
                    )}
                >
                    ${balance.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">
                    Net P/L
                </p>
            </div>

            <AddBalanceDialog />
        </div>

    );
}
