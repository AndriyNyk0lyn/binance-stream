import { AlertCircle } from "lucide-react";

type Props = {
  error: string;
};

const ErrorBlock = ({ error }: Props) => {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-destructive">
      <AlertCircle className="size-5" />
      <div>
        <p className="font-medium">Failed to load tickers</p>
        <p className="text-sm">{error}</p>
      </div>
    </div>
  );
};

export default ErrorBlock;
