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
import { Check, ChevronRight, Download, FileText, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../hooks/useAuth";
import type { UseProductsReturn } from "../hooks/useProducts";
import type { Product } from "../types";
import { PRODUCT_FIELDS } from "../types";

const SAMPLE_CSV = `name,sku,category,price,stock,status,brand,description,imageUrl
"Mechanical Keyboard TKL","MKB-TKL-BLK","Electronics","89.99","45","active","Keychron","Tenkeyless mechanical keyboard with Gateron switches","https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop"
"Wireless Mouse Ergonomic","WM-ERG-GRY","Electronics","49.99","82","active","Logitech","Ergonomic wireless mouse with 70-day battery","https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop"
"USB-C Hub 7-in-1","USB-HUB-7N1","Electronics","39.99","120","active","Anker","7-in-1 USB-C hub with 4K HDMI and 100W PD",""
"Laptop Stand Aluminum","LST-ALU-SLV","Electronics","34.99","5","active","Rain Design","Adjustable aluminum laptop stand for all MacBooks",""
"Blue Light Glasses","BLG-RND-BLK","Clothing","19.99","200","active","Felix Gray","Blue light blocking glasses for screen use",""`;

function parseCSV(text: string): {
  headers: string[];
  rows: Record<string, string>[];
} {
  const lines = text.trim().split("\n");
  if (lines.length < 2) return { headers: [], rows: [] };
  const headers = lines[0]
    .split(",")
    .map((h) => h.trim().replace(/^"|"$/g, ""));
  const rows = lines.slice(1).map((line) => {
    const cells: string[] = [];
    let current = "";
    let inQuotes = false;
    for (const ch of line) {
      if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === "," && !inQuotes) {
        cells.push(current);
        current = "";
      } else {
        current += ch;
      }
    }
    cells.push(current);
    return Object.fromEntries(
      headers.map((h, i) => [h, (cells[i] ?? "").trim()]),
    );
  });
  return { headers, rows };
}

interface Props {
  productsHook: UseProductsReturn;
}

export function ImportPage({ productsHook }: Props) {
  const { role } = useAuth();
  const isAdmin = role === "admin";
  const { bulkAddProducts } = productsHook;

  const fileRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [csvHeaders, setCsvHeaders] = useState<string[]>([]);
  const [csvRows, setCsvRows] = useState<Record<string, string>[]>([]);
  const [fileName, setFileName] = useState("");
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [imported, setImported] = useState(0);

  const downloadSample = () => {
    const blob = new Blob([SAMPLE_CSV], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sample_products.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFile = (file: File) => {
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const { headers, rows } = parseCSV(text);
      setCsvHeaders(headers);
      setCsvRows(rows);
      const autoMap: Record<string, string> = {};
      for (const field of PRODUCT_FIELDS) {
        const match = headers.find(
          (h) => h.toLowerCase().replace(/[^a-z]/g, "") === field.toLowerCase(),
        );
        if (match) autoMap[field] = match;
      }
      setMapping(autoMap);
      setStep(2);
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file?.name.endsWith(".csv")) handleFile(file);
    else toast.error("Please drop a CSV file");
  };

  const handleImport = () => {
    const items = csvRows
      .map((row) => {
        const p: Omit<Product, "id" | "createdAt"> = {
          name: row[mapping.name] ?? "",
          sku: row[mapping.sku] ?? "",
          category: row[mapping.category] ?? "Other",
          price: Number.parseFloat(row[mapping.price] ?? "0") || 0,
          stock: Number.parseInt(row[mapping.stock] ?? "0") || 0,
          status: (row[mapping.status] as any) || "active",
          brand: row[mapping.brand] ?? "",
          description: row[mapping.description] ?? "",
          imageUrl: row[mapping.imageUrl] ?? "",
        };
        return p;
      })
      .filter((p) => p.name && p.sku);

    if (items.length === 0) {
      toast.error("No valid rows to import");
      return;
    }
    bulkAddProducts(items);
    setImported(items.length);
    setStep(4);
    toast.success(`Imported ${items.length} products`);
  };

  const reset = () => {
    setStep(1);
    setCsvHeaders([]);
    setCsvRows([]);
    setFileName("");
    setMapping({});
    setImported(0);
  };

  if (!isAdmin) {
    return (
      <div className="p-6" data-ocid="import.page">
        <h1 className="text-xl font-bold mb-4">CSV Import</h1>
        <div className="bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-muted-foreground">
          View only — admin access required to import products.
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 animate-fade-in" data-ocid="import.page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">CSV Import</h1>
          <p className="text-xs text-muted-foreground">
            Import products from a CSV file
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={downloadSample}
          className="gap-1.5 text-xs h-8"
          data-ocid="import.download.button"
        >
          <Download size={13} /> Sample CSV
        </Button>
      </div>

      {/* Steps indicator */}
      <div className="flex items-center gap-1 text-xs">
        {["Upload", "Map Columns", "Preview", "Done"].map((label, i) => (
          <div key={label} className="flex items-center gap-1">
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                step > i + 1
                  ? "bg-success text-success-foreground"
                  : step === i + 1
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {step > i + 1 ? <Check size={10} /> : i + 1}
            </div>
            <span
              className={
                step === i + 1 ? "font-semibold" : "text-muted-foreground"
              }
            >
              {label}
            </span>
            {i < 3 && (
              <ChevronRight size={12} className="text-muted-foreground" />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Upload */}
      {step === 1 && (
        <Card>
          <CardContent className="p-6">
            <label
              htmlFor="csv-upload"
              className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${
                dragging
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              data-ocid="import.dropzone"
            >
              <Upload size={32} className="text-muted-foreground mb-3" />
              <p className="font-semibold text-sm">Drop your CSV file here</p>
              <p className="text-xs text-muted-foreground mt-1">
                or click to browse
              </p>
            </label>
            <input
              id="csv-upload"
              ref={fileRef}
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
            />
          </CardContent>
        </Card>
      )}

      {/* Step 2: Map columns */}
      {step === 2 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">
              <FileText size={14} className="inline mr-1.5" />
              {fileName} — {csvRows.length} rows detected
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-xs text-muted-foreground">
              Map your CSV columns to product fields:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {PRODUCT_FIELDS.map((field) => (
                <div key={field} className="flex items-center gap-2">
                  <span className="text-[11px] font-mono w-24 shrink-0 text-muted-foreground">
                    {field}
                  </span>
                  <Select
                    value={mapping[field] ?? ""}
                    onValueChange={(v) =>
                      setMapping((m) => ({ ...m, [field]: v }))
                    }
                  >
                    <SelectTrigger className="h-7 text-xs flex-1">
                      <SelectValue placeholder="— skip —" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">— skip —</SelectItem>
                      {csvHeaders.map((h) => (
                        <SelectItem key={h} value={h}>
                          {h}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>
            <div className="flex gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                className="text-xs h-7"
                onClick={reset}
              >
                Back
              </Button>
              <Button
                size="sm"
                className="text-xs h-7"
                onClick={() => setStep(3)}
              >
                Preview →
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Preview */}
      {step === 3 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Preview (first 5 rows)</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    {PRODUCT_FIELDS.filter((f) => mapping[f]).map((f) => (
                      <TableHead key={f} className="text-[11px]">
                        {f}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {csvRows.slice(0, 5).map((row, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: preview rows have no unique id
                    <TableRow key={i}>
                      {PRODUCT_FIELDS.filter((f) => mapping[f]).map((f) => (
                        <TableCell
                          key={f}
                          className="text-[11px] max-w-[120px] truncate"
                        >
                          {row[mapping[f]] ?? ""}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="p-4 flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="text-xs h-7"
                onClick={() => setStep(2)}
              >
                Back
              </Button>
              <Button
                size="sm"
                className="text-xs h-7"
                onClick={handleImport}
                data-ocid="import.confirm.button"
              >
                Import {csvRows.length} Products
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Done */}
      {step === 4 && (
        <Card>
          <CardContent
            className="p-8 text-center space-y-3"
            data-ocid="import.success_state"
          >
            <div className="w-12 h-12 bg-success/15 rounded-full flex items-center justify-center mx-auto">
              <Check size={20} className="text-success" />
            </div>
            <p className="font-semibold">Import Complete!</p>
            <p className="text-sm text-muted-foreground">
              {imported} products were successfully imported.
            </p>
            <Button
              size="sm"
              variant="outline"
              onClick={reset}
              className="text-xs"
            >
              Import Another File
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
