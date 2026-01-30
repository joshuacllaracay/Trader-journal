"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TRADING_PAIRS } from "@/lib/pairs";
import { ChevronDown } from "lucide-react";

export function PairsDropdown() {
  return (
    <DropdownMenu>
      {/* Trigger */}
      <DropdownMenuTrigger className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition cursor-pointer">
        Pairs <ChevronDown size={14} />
      </DropdownMenuTrigger>

      {/* Content */}
      <DropdownMenuContent
        align="start"
        className="w-56 bg-background/95 backdrop-blur border-border"
      >
        {/* Forex */}
        <DropdownMenuLabel>Forex</DropdownMenuLabel>
        {TRADING_PAIRS.filter(p => p.market === "forex").map(p => (
          <div
            key={p.value}
            className="px-2 py-1.5 text-sm text-foreground select-none"
          >
            {p.label}
          </div>
        ))}

        <DropdownMenuSeparator />

        {/* Futures */}
        <DropdownMenuLabel>Futures</DropdownMenuLabel>
        {TRADING_PAIRS.filter(p => p.market === "futures").map(p => (
          <div
            key={p.value}
            className="px-2 py-1.5 text-sm text-foreground select-none"
          >
            {p.label}
          </div>
        ))}

        <DropdownMenuSeparator />

        {/* Indices */}
        <DropdownMenuLabel>Indices</DropdownMenuLabel>
        {TRADING_PAIRS.filter(p => p.market === "indices").map(p => (
          <div
            key={p.value}
            className="px-2 py-1.5 text-sm text-foreground select-none"
          >
            {p.label}
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
