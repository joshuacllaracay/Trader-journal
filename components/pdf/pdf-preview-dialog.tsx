"use client";

import { useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PDFViewer, PDFDownloadLink } from "@react-pdf/renderer";
import { TradingReportPDF } from "./TradingReportPDF";
import { useTradeStore } from "@/store/trade-store";
import { PdfTradeEntry } from "@/types/trade";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}

export function PdfPreviewDialog({ open, onOpenChange }: Props) {
  /**
   * ✅ SAFE ZUSTAND SELECTOR
   * - selector returns SAME reference unless trades change
   */
  const tradesMap = useTradeStore((s) => s.trades);

  /**
   * ✅ derive arrays with useMemo (NO infinite loop)
   */
  const pdfTrades: PdfTradeEntry[] = useMemo(() => {
    return Object.values(tradesMap).filter(
      (t): t is PdfTradeEntry => Boolean(t.pair)
    );
  }, [tradesMap]);

  const balanceHistory = useMemo(() => {
    let balance = 0;
    return pdfTrades.map((t) => {
      balance += t.result === "win" ? t.amount : -t.amount;
      return balance;
    });
  }, [pdfTrades]);

  const topPairs = useMemo(() => {
    const counts: Record<string, number> = {};
    pdfTrades.forEach((t) => {
      counts[t.pair] = (counts[t.pair] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([pair, count]) => ({ pair, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);
  }, [pdfTrades]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* ✅ HUGE MODAL */}
      <DialogContent
        className="
          w-[95vw]
          h-[95vh]
          max-w-none
          max-h-none
          p-0
          flex
          flex-col
        "
      >
        <DialogHeader className="px-6 py-4 border-b">
          <DialogTitle>PDF Report Preview</DialogTitle>
        </DialogHeader>

        {/* ✅ PDF VIEWER AREA */}
        <div className="flex-1 bg-neutral-800">
          <PDFViewer
            width="100%"
            height="100%"
            showToolbar
            className="border-0"
          >
            <TradingReportPDF
              trades={pdfTrades}
              balanceHistory={balanceHistory}
              topPairs={topPairs}
            />
          </PDFViewer>
        </div>

        {/* ✅ FOOTER */}
        <div className="px-6 py-4 border-t flex justify-end">
          <PDFDownloadLink
            document={
              <TradingReportPDF
                trades={pdfTrades}
                balanceHistory={balanceHistory}
                topPairs={topPairs}
              />
            }
            fileName="trading-report.pdf"
          >
            {({ loading }) => (
              <button
                className="
                  bg-green-600
                  hover:bg-green-700
                  text-white
                  px-6
                  py-2
                  rounded-md
                  font-medium
                "
              >
                {loading ? "Preparing PDF..." : "Download PDF"}
              </button>
            )}
          </PDFDownloadLink>
        </div>
      </DialogContent>
    </Dialog>
  );
}
