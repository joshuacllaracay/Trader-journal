export interface TradeEntry {
  date: string;
  amount: number;
  result: "win" | "loss";
  note?: string;
  pair?: string;
}

/* ✅ PDF-SAFE VERSION */
export interface PdfTradeEntry {
  date: string;
  amount: number;
  result: "win" | "loss";
  pair: string; // REQUIRED
}
