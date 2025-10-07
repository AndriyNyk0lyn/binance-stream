import type { TickerViewModel } from "@/hooks/useBinanceTickers";

export const resolveDirection = (
  previous: number | undefined,
  current: number
): TickerViewModel["direction"] => {
  if (previous == null) return "flat";
  if (current > previous) return "up";
  if (current < previous) return "down";
  return "flat";
};
