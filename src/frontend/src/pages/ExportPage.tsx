import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FileDown } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../hooks/useAuth";
import type { UseProductsReturn } from "../hooks/useProducts";
import type { Product } from "../types";
import type { UseTemplatesReturn } from "./TemplatesPage";

interface Props {
  productsHook: UseProductsReturn;
  templatesHook: UseTemplatesReturn;
}

function productValue(p: Product, field: string): string {
  switch (field) {
    case "name":
      return p.name;
    case "sku":
      return p.sku;
    case "price":
      return p.price.toFixed(2);
    case "stock":
      return String(p.stock);
    case "category":
      return p.category;
    case "brand":
      return p.brand;
    case "description":
      return p.description;
    case "status":
      return p.status;
    case "imageUrl":
      return p.imageUrl;
    default:
      return "";
  }
}

export function ExportPage({ productsHook, templatesHook }: Props) {
  const { role } = useAuth();
  const isAdmin = role === "admin";
  const { products } = productsHook;
  const { templates } = templatesHook;
  const [selectedId, setSelectedId] = useState(templates[0]?.id ?? "");

  const template = templates.find((t) => t.id === selectedId);

  const handleExport = () => {
    if (!template) {
      toast.error("Select a template first");
      return;
    }
    const headers = template.fieldMappings.map((m) => m.targetColumn);
    const rows = products.map((p) =>
      template.fieldMappings
        .map((m) => {
          const v = productValue(p, m.sourceField);
          return v.includes(",") || v.includes('"')
            ? `"${v.replace(/"/g, '""')}"`
            : v;
        })
        .join(","),
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${template.name.toLowerCase().replace(/\s+/g, "_")}_export.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${products.length} products`);
  };

  if (!isAdmin) {
    return (
      <div className="p-6" data-ocid="export.page">
        <h1 className="text-xl font-bold mb-4">CSV Export</h1>
        <div className="bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-muted-foreground">
          View only — admin access required to export.
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-5 animate-fade-in" data-ocid="export.page">
      <div>
        <h1 className="text-xl font-bold">CSV Export</h1>
        <p className="text-xs text-muted-foreground">
          Export your product catalog for any marketplace
        </p>
      </div>

      <Card>
        <CardContent className="p-4 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="flex-1 space-y-1">
              <p className="text-xs font-medium">Export Template</p>
              <Select value={selectedId} onValueChange={setSelectedId}>
                <SelectTrigger
                  className="h-8 text-xs"
                  data-ocid="export.template.select"
                >
                  <SelectValue placeholder="Select template" />
                </SelectTrigger>
                <SelectContent>
                  {templates.map((t) => (
                    <SelectItem key={t.id} value={t.id}>
                      {t.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end gap-2">
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Products</p>
                <p className="text-lg font-bold">{products.length}</p>
              </div>
              <Button
                size="sm"
                onClick={handleExport}
                className="gap-1.5"
                data-ocid="export.download.button"
              >
                <FileDown size={14} /> Export CSV
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {template && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <CardTitle className="text-sm">{template.name}</CardTitle>
              <Badge variant="secondary" className="text-[10px]">
                {template.platform}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table data-ocid="export.mappings.table">
              <TableHeader>
                <TableRow className="border-t">
                  <TableHead className="text-[11px] pl-4">
                    Source Field
                  </TableHead>
                  <TableHead className="text-[11px]">→ CSV Column</TableHead>
                  <TableHead className="text-[11px] pr-4">
                    Sample Value
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {template.fieldMappings.map((m) => (
                  <TableRow key={m.sourceField}>
                    <TableCell className="pl-4 py-2 text-[11px] font-mono text-muted-foreground">
                      {m.sourceField}
                    </TableCell>
                    <TableCell className="py-2 text-[11px] font-semibold">
                      {m.targetColumn}
                    </TableCell>
                    <TableCell className="pr-4 py-2 text-[11px] text-muted-foreground truncate max-w-[160px]">
                      {products[0]
                        ? productValue(products[0], m.sourceField)
                        : ""}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
