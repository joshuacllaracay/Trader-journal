import { Calendar } from "@/components/calendar/calendar";
import { AccountPanel } from "@/components/account-panel";

export default function Home() {
  return (
    <main className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Trading Journal
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <Calendar />
        <AccountPanel />
      </div>
    </main>
  );
}
