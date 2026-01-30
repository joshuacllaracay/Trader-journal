"use client";

import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { ReactNode } from "react";

type CalculatorPopupProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
};

export default function CalculatorPopup({
  open,
  onClose,
  children,
}: CalculatorPopupProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="bg-white text-black max-w-md w-full p-6 rounded-lg shadow-lg z-[99999]"
        style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
      >
        {children}
      </DialogContent>
    </Dialog>
  );
}
