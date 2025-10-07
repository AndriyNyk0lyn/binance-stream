import { cn } from "@/lib/utils";

type Props = {
  isConnected: boolean;
};

export const StatusIndicator = ({ isConnected }: Props) => {
  return (
    <span className="flex items-center gap-2 text-sm text-muted-foreground">
      <span
        className={cn(
          "size-2 rounded-full",
          isConnected ? "bg-emerald-500" : "bg-rose-500"
        )}
      />
      {isConnected ? "Live" : "Connecting"}
    </span>
  );
};
