"use client";

import Link from "next/link";
import { useState } from "react";
import { TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PairsDropdown } from "../navbar/pairs-dropdown";
import { CalculatorDialog } from "../calculator/calculator-dialog";

export function Navbar() {
  const [calcOpen, setCalcOpen] = useState(false);

  return (
    <>
      <header className="border-b border-border bg-background/95 backdrop-blur relative z-40">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <TrendingUp className="h-5 w-5 text-green-500" />
            <span className="text-sm uppercase tracking-widest">
              Trader Journal
            </span>
          </Link>

          <nav className="flex items-center gap-6">
            <PairsDropdown />
            <Link href="/journal">Journal</Link>
            <button
              onClick={() => setCalcOpen(true)}
              className="hover:text-green-400 transition"
            >
              Calculator
            </button>
            <Link href="/settings">Settings</Link>
          </nav>

          <Button
            size="sm"
            variant="outline"
            className="border-green-600/40 text-green-500"
          >
            Live Mode
          </Button>
        </div>
      </header>

      <CalculatorDialog open={calcOpen} onOpenChange={setCalcOpen} />
    </>
  );
}
