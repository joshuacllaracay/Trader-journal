export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          © {new Date().getFullYear()} Trader Journal
        </span>

        <span className="text-[11px] uppercase tracking-widest">
          Discipline • Risk • Consistency
        </span>
      </div>
    </footer>
  );
}
