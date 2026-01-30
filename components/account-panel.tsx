import { AccountSummaryHeader } from "./account-summary";
import { ExportPDFButton } from "./export/export-pdf";
import { TransactionHistory } from "./transaction-history";

export function AccountPanel() {
  return (
    <div className="rounded-lg border p-4 space-y-4">
      <AccountSummaryHeader />
      <ExportPDFButton />
      <TransactionHistory />
    </div>
  );
}
