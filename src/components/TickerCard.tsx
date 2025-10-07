import { memo } from "react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import type { TickerViewModel } from "@/hooks/useBinanceTickers";
import { formatCurrency, formatPercent } from "../helpers/formatters";

type Props = {
  ticker: TickerViewModel;
};

const directionIcon = {
  up: ArrowUpRight,
  down: ArrowDownRight,
  flat: Minus,
};

const priceColor = {
  up: "text-emerald-500",
  down: "text-rose-500",
  flat: "text-muted-foreground",
};

const RawTickerCard = ({ ticker }: Props) => {
  const Icon = directionIcon[ticker.direction];

  return (
    <Card data-symbol={ticker.symbol} className="transition-shadow hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">{ticker.displaySymbol}</CardTitle>
        <Badge variant="secondary" className="capitalize">
          {ticker.quoteAsset}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-3xl font-bold">{formatCurrency(ticker.lastPrice)}</span>
          <span className={cn("flex items-center gap-1 text-sm font-medium", priceColor[ticker.direction])}>
            <Icon className="size-4" />
            {formatPercent(ticker.priceChangePercent)}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          <div>
            <p>24h High</p>
            <p className="font-semibold text-foreground">{formatCurrency(ticker.highPrice)}</p>
          </div>
          <div>
            <p>24h Low</p>
            <p className="font-semibold text-foreground">{formatCurrency(ticker.lowPrice)}</p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between text-xs text-muted-foreground">
        <span>Volume: {formatCurrency(ticker.volume, 3)}</span>
        <span>Quote: {formatCurrency(ticker.quoteVolume, 0)}</span>
      </CardFooter>
    </Card>
  );
}

export const TickerCard = memo(RawTickerCard);

