"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Loader2 } from "lucide-react";
import { useTradeStore } from "@/store/trade-store";

export function AddBalanceDialog() {
  const addBalance = useTradeStore((s) => s.addBalance);

  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"add" | "withdraw">("add");
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    if (!amount || Number(amount) <= 0) return;

    setLoading(true);

    // Simulate async operation (API / DB later)
    await new Promise((resolve) => setTimeout(resolve, 800));

    addBalance(Number(amount), type);

    setLoading(false);
    setAmount("");
    setType("add");
    setOpen(false); // ✅ CLOSE DIALOG
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="icon"
          variant="outline"
          className="border-green-500/40 text-green-400 hover:bg-green-500/10"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-sm w-full">
        <DialogHeader>
          <DialogTitle>Balance Adjustment</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-3">
            <Input
              type="number"
              placeholder="Amount"
              className="w-full"
              value={amount}
              disabled={loading}
              onChange={(e) => setAmount(e.target.value)}
            />

            <Select
              value={type}
              disabled={loading}
              onValueChange={(v) =>
                setType(v as "add" | "withdraw")
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select action" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="add">Add Funds</SelectItem>
                <SelectItem value="withdraw">Withdraw</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            className="w-full"
            disabled={loading || !amount || Number(amount) <= 0}
            onClick={handleConfirm}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              "Confirm"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
