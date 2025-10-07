import { TickerCard } from "@/components/TickerCard";
import useBinanceTickers from "@/hooks/useBinanceTickers";
import { StatusIndicator } from "@/components/dashboard/StatusIndicator";
import Placeholder from "@/components/dashboard/Placeholder";
import ErrorBlock from "@/components/dashboard/ErrorBlock";

const Dashboard = () => {
  const { tickers, isLoading, isConnected, error } = useBinanceTickers();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Top Spot Markets</h2>
        </div>
        <StatusIndicator isConnected={isConnected} />
      </div>

      {error ? <ErrorBlock error={error} /> : null}

      {isLoading ? (
        <Placeholder />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {tickers.map((ticker) => (
            <TickerCard key={ticker.symbol} ticker={ticker} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
