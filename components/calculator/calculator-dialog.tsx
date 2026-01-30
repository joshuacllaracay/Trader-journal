"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import clsx from "clsx";

const KEYS = [
  { label: "AC", value: "AC" },
  { label: "⌫", value: "BACK" },
  { label: "%", value: "%" },
  { label: "÷", value: "/" },

  { label: "7", value: "7" },
  { label: "8", value: "8" },
  { label: "9", value: "9" },
  { label: "×", value: "*" },

  { label: "4", value: "4" },
  { label: "5", value: "5" },
  { label: "6", value: "6" },
  { label: "−", value: "-" },

  { label: "1", value: "1" },
  { label: "2", value: "2" },
  { label: "3", value: "3" },
  { label: "+", value: "+" },

  { label: "0", value: "0", span: 2 },
  { label: ".", value: "." },
  { label: "=", value: "=", span: 4 },
];

function safeEval(expr: string): number | null {
  try {
    const cleaned = expr.replace(/[^0-9+\-*/().%]/g, "");
    const percentConverted = cleaned.replace(/(\d+(\.\d+)?)%/g, "($1/100)");
    // eslint-disable-next-line no-new-func
    const result = Function(`"use strict"; return (${percentConverted})`)();
    if (typeof result === "number" && isFinite(result)) return result;
    return null;
  } catch {
    return null;
  }
}

export function CalculatorDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [expr, setExpr] = React.useState("0");

  const [lastTotal, setLastTotal] = React.useState<string | null>(null);
  const [lastExpression, setLastExpression] = React.useState<string | null>(null);

  const [justEvaluated, setJustEvaluated] = React.useState(false);

  const commit = (val: string) => {
    if (val === "AC") {
      setExpr("0");
      setLastTotal(null);
      setLastExpression(null);
      setJustEvaluated(false);
      return;
    }

    if (val === "BACK") {
      setExpr((prev) => (prev.length <= 1 ? "0" : prev.slice(0, -1)));
      return;
    }

    if (val === "=") {
      const result = safeEval(expr);
      if (result !== null) {
        const formatted =
          Number.isInteger(result) ? String(result) : String(+result.toFixed(8));

        setLastTotal(formatted);
        setLastExpression(`${expr} = ${formatted}`);
        setExpr("0");
        setJustEvaluated(true);
      }
      return;
    }

    // Start fresh after equals
    if (justEvaluated) {
      if (/[0-9.]/.test(val)) {
        setExpr(val);
      } else {
        setExpr("0" + val);
      }
      setJustEvaluated(false);
      return;
    }

    setExpr((prev) => (prev === "0" ? val : prev + val));
  };

  // Keyboard support
  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key;
      if (k === "Escape") return onOpenChange(false);
      if (k === "Enter") return commit("=");
      if (k === "Backspace") return commit("BACK");
      if (k === "Delete") return commit("AC");
      if (["+", "-", "*", "/", ".", "%"].includes(k)) return commit(k);
      if (/^\d$/.test(k)) return commit(k);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, expr, justEvaluated]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-white text-black p-6 rounded-xl shadow-xl">
        <DialogHeader>
          <DialogTitle>Calculator</DialogTitle>
        </DialogHeader>

        {/* DISPLAY */}
        <div className="bg-gray-100 rounded-lg p-4 min-h-[90px]">
          <div className="flex justify-between text-sm text-gray-500">
            <span>{lastTotal ?? ""}</span>
            <span>{lastExpression ?? ""}</span>
          </div>

          <div className="text-right text-3xl font-bold mt-2">{expr}</div>
        </div>

        {/* KEYS */}
        <div className="mt-4 grid grid-cols-4 gap-3">
          {KEYS.map((k) => (
            <Button
              key={k.label}
              onClick={() => commit(k.value)}
              className={clsx(
                "h-14 text-lg font-medium text-black",
                k.span === 2 && "col-span-2",
                k.span === 4 &&
                  "col-span-4 bg-green-600 hover:bg-green-700 text-white",
                ["/", "*", "-", "+"].includes(k.value) &&
                  "bg-green-100 hover:bg-green-200",
                !["/", "*", "-", "+", "="].includes(k.value) &&
                  "bg-gray-200 hover:bg-gray-300"
              )}
              variant="secondary"
            >
              {k.label}
            </Button>
          ))}
        </div>

        <div className="mt-4 text-xs text-gray-500 text-center">
          Keyboard supported (Enter, Backspace, numbers, operators)
        </div>
      </DialogContent>
    </Dialog>
  );
}
