import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertTriangle,
  ArrowRight,
  Package,
  Tag,
  TrendingUp,
} from "lucide-react";
import { StatusBadge } from "../components/StatusBadge";
import type { UseProductsReturn } from "../hooks/useProducts";
import type { NavPage } from "../types";

interface Props {
  productsHook: UseProductsReturn;
  onNavigate: (page: NavPage) => void;
}

export function DashboardPage({ productsHook, onNavigate }: Props) {
  const { products, stats } = productsHook;
  const topProducts = products.slice(0, 10);

  const metrics = [
    {
      title: "Total Products",
      value: stats.total,
      icon: Package,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      title: "Active Listings",
      value: stats.active,
      icon: TrendingUp,
      color: "text-success",
      bg: "bg-success/10",
    },
    {
      title: "Low Stock Items",
      value: stats.lowStock,
      icon: AlertTriangle,
      color: "text-destructive",
      bg: "bg-destructive/10",
    },
    {
      title: "Total SKUs",
      value: stats.totalSkus,
      icon: Tag,
      color: "text-warning-foreground",
      bg: "bg-warning/10",
    },
  ];

  return (
    <div className="p-6 space-y-6 animate-fade-in" data-ocid="dashboard.page">
      <div>
        <h1 className="text-xl font-bold">Dashboard</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Overview of your product catalog
        </p>
      </div>

      {/* Metric Cards */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="dashboard.panel"
      >
        {metrics.map((m, i) => (
          <Card
            key={m.title}
            className="shadow-card"
            data-ocid={`dashboard.card.${i + 1}`}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div
                  className={`w-9 h-9 rounded-lg ${m.bg} flex items-center justify-center`}
                >
                  <m.icon size={16} className={m.color} />
                </div>
              </div>
              <div className="mt-3">
                <p className="text-2xl font-bold">{m.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {m.title}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Top Products Table */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold">
              Inventory Summary
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs h-7 gap-1"
              onClick={() => onNavigate("inventory")}
              data-ocid="dashboard.inventory.link"
            >
              View All <ArrowRight size={12} />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table data-ocid="dashboard.table">
              <TableHeader>
                <TableRow className="border-t">
                  <TableHead className="text-[11px] pl-4">Product</TableHead>
                  <TableHead className="text-[11px]">SKU</TableHead>
                  <TableHead className="text-[11px]">Category</TableHead>
                  <TableHead className="text-[11px]">Stock</TableHead>
                  <TableHead className="text-[11px]">Status</TableHead>
                  <TableHead className="text-[11px] text-right pr-4">
                    Price
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topProducts.map((p, i) => (
                  <TableRow
                    key={p.id}
                    data-ocid={`dashboard.row.item.${i + 1}`}
                  >
                    <TableCell className="pl-4 py-2.5">
                      <span className="text-[12px] font-medium max-w-[160px] truncate block">
                        {p.name}
                      </span>
                    </TableCell>
                    <TableCell className="py-2.5">
                      <span className="text-[11px] font-mono text-muted-foreground">
                        {p.sku}
                      </span>
                    </TableCell>
                    <TableCell className="py-2.5">
                      <Badge variant="secondary" className="text-[10px]">
                        {p.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-2.5">
                      <span
                        className={`text-[12px] font-medium ${p.stock < 10 ? "text-destructive" : ""}`}
                      >
                        {p.stock < 10 && (
                          <AlertTriangle size={10} className="inline mr-1" />
                        )}
                        {p.stock}
                      </span>
                    </TableCell>
                    <TableCell className="py-2.5">
                      <StatusBadge status={p.status} />
                    </TableCell>
                    <TableCell className="text-right pr-4 py-2.5">
                      <span className="text-[12px] font-semibold">
                        ${p.price.toFixed(2)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {topProducts.length === 0 && (
            <div
              className="py-10 text-center text-muted-foreground text-sm"
              data-ocid="dashboard.empty_state"
            >
              No products yet.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
