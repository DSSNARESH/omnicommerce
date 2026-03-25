import { Badge } from "@/components/ui/badge";
import { statusColor } from "../hooks/useProducts";
import type { ProductStatus } from "../types";

export function StatusBadge({ status }: { status: ProductStatus }) {
  const label = status.charAt(0).toUpperCase() + status.slice(1);
  return (
    <Badge
      variant="outline"
      className={`text-[10px] font-semibold border ${statusColor(status)}`}
    >
      {label}
    </Badge>
  );
}
