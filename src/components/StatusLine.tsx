import { Info } from "lucide-react";
import { STATUS_NOTICE } from "@/data/pilot";

/** One plain statement of where the service is today. */
const StatusLine = ({ text = STATUS_NOTICE }: { text?: string }) => (
  <p className="flex items-start gap-3 text-foreground max-w-3xl" data-testid="status-line">
    <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
    <span>{text}</span>
  </p>
);

export default StatusLine;
