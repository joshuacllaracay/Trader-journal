import { create } from "zustand";
import { persist } from "zustand/middleware";

/* =====================
   TYPES
===================== */
export type TradeResult = "win" | "loss";

export interface TradeEntry {
  date: string;
  amount: number;
  result: TradeResult;
  note?: string;
  pair?: string; // ✅ optional is CORRECT here
}

export type BalanceActionType = "add" | "withdraw";

export interface Transaction {
  id: string;
  date: string;
  label: string;
  amount: number;
  pair?: string;
}

interface TradeStore {
  trades: Record<string, TradeEntry>;
  transactions: Transaction[];
  balance: number;

  favorites: string[];
  toggleFavorite: (pair: string) => void;
  isFavorite: (pair: string) => boolean;

  addTrade: (trade: TradeEntry) => void;
  addBalance: (amount: number, type: BalanceActionType) => void;
  reset: () => void;
}

/* =====================
   STORE
===================== */
export const useTradeStore = create<TradeStore>()(
  persist(
    (set, get) => ({
      trades: {},
      transactions: [],
      balance: 0,
      favorites: [],

      toggleFavorite: (pair) =>
        set((state) => ({
          favorites: state.favorites.includes(pair)
            ? state.favorites.filter((p) => p !== pair)
            : [...state.favorites, pair],
        })),

      isFavorite: (pair) => get().favorites.includes(pair),

      addBalance: (amount, type) =>
        set((state) => {
          const signed = type === "add" ? amount : -amount;
          return {
            balance: state.balance + signed,
            transactions: [
              {
                id: crypto.randomUUID(),
                date: new Date().toISOString(),
                label: type === "add" ? "Add Funds" : "Withdraw",
                amount: signed,
              },
              ...state.transactions,
            ],
          };
        }),

      addTrade: (trade) =>
        set((state) => {
          const delta =
            trade.result === "win"
              ? trade.amount
              : -trade.amount;

          return {
            balance: state.balance + delta,
            trades: {
              ...state.trades,
              [trade.date]: trade,
            },
            transactions: [
              {
                id: crypto.randomUUID(),
                date: trade.date,
                label: "Trade",
                pair: trade.pair,
                amount: delta,
              },
              ...state.transactions,
            ],
          };
        }),

      reset: () =>
        set({
          trades: {},
          transactions: [],
          balance: 0,
          favorites: [],
        }),
    }),
    {
      name: "trader-journal-store",
      version: 2,
      migrate: (state: any) => ({
        ...state,
        favorites: state?.favorites ?? [],
      }),
    }
  )
);
