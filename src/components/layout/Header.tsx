import { BadgeDollarSign } from "lucide-react";

export function Header() {
  return (
    <header className="flex items-center justify-between gap-4 border-b bg-background/80 px-6 py-4 backdrop-blur">
      <div className="flex items-center gap-3">
        <BadgeDollarSign className="size-6 text-primary" />
        <div>
          <h1 className="text-xl font-semibold">Spot Monitor</h1>
          <p className="text-sm text-muted-foreground">Live Binance tickers via WebSocket streaming.</p>
        </div>
      </div>
    </header>
  );
}

