"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { useTradeStore } from "@/store/trade-store";
import { PairSelect } from "./pair-select";

export function TradeDialog({
  date,
  children,
}: {
  date: string;
  children: React.ReactNode;
}) {
  const addTrade = useTradeStore((s) => s.addTrade);
  const existingTrade = useTradeStore((s) => s.trades[date]);

  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [pair, setPair] = useState("");
  const [loadingAction, setLoadingAction] =
    useState<"win" | "loss" | null>(null);

  useEffect(() => {
    if (!open) return;
    if (existingTrade) {
      setAmount(String(existingTrade.amount));
      setNote(existingTrade.note ?? "");
      setPair(existingTrade.pair ?? "");
    } else {
      setAmount("");
      setNote("");
      setPair("");
    }
  }, [open, existingTrade]);

  const handleSubmit = async (result: "win" | "loss") => {
    if (!amount || Number(amount) <= 0 || !pair) return;

    setLoadingAction(result);
    await new Promise((res) => setTimeout(res, 800));

    addTrade({
      date,
      amount: Number(amount),
      result,
      note,
      pair,
    });

    setLoadingAction(null);
    setOpen(false);
  };

  const isLoading = loadingAction !== null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="max-w-md w-full bg-[#111] text-white border border-border">
        <DialogHeader>
          <DialogTitle className="text-white">
            Trade for {date}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          {/* Pair select dropdown */}
          <PairSelect value={pair} onChange={setPair} />

          <Input
            type="number"
            placeholder="Amount"
            value={amount}
            disabled={isLoading}
            onChange={(e) => setAmount(e.target.value)}
            className="bg-[#1c1c1c] text-white border border-border"
          />

          <Textarea
            placeholder="Notes (optional)"
            value={note}
            disabled={isLoading}
            onChange={(e) => setNote(e.target.value)}
            className="bg-[#1c1c1c] text-white border border-border"
          />

          <div className="flex gap-2 pt-1">
            <Button
              className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              disabled={isLoading}
              onClick={() => handleSubmit("win")}
            >
              {loadingAction === "win" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Win"
              )}
            </Button>

            <Button
              className="flex-1 bg-red-600 hover:bg-red-700 text-white"
              disabled={isLoading}
              onClick={() => handleSubmit("loss")}
            >
              {loadingAction === "loss" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Loss"
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
