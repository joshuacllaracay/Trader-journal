"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TRADING_PAIRS } from "@/lib/pairs";
import { useTradeStore } from "@/store/trade-store";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export function PairSelect({ value, onChange }: Props) {
  const favorites = useTradeStore((s) => s.favorites);

  const isFavorite = (pair: string) => favorites.includes(pair);

  const sortedPairs = [
    ...TRADING_PAIRS.filter((p) => favorites.includes(p.value)),
    ...TRADING_PAIRS.filter((p) => !favorites.includes(p.value)),
  ];

  return (
    <Select
      value={value}
      onValueChange={onChange}
      onOpenChange={(open) => {
        document.body.style.overflow = open ? "hidden" : "";
      }}
    >
      <SelectTrigger className="w-full bg-muted text-white border border-border">
        <SelectValue placeholder="Select pair" />
      </SelectTrigger>

      <SelectContent
        position="popper"
        sideOffset={6}
        className="z-[100] bg-background text-white border border-border max-h-72 overflow-y-auto"
      >
        {sortedPairs.map((pair) => (
          <SelectItem
            key={pair.value}
            value={pair.value}
            className="pr-10 hover:bg-muted/70"
          >
            {pair.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
