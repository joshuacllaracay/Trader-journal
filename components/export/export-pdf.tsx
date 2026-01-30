"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PdfPreviewDialog } from "../pdf/pdf-preview-dialog";

export function ExportPDFButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        className="bg-green-600 hover:bg-green-700"
        onClick={() => setOpen(true)}
      >
        Download PDF Report
      </Button>

      <PdfPreviewDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
