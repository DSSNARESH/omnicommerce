import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { AlertTriangle, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { ProductImage } from "../components/ProductImage";
import { StatusBadge } from "../components/StatusBadge";
import { useAuth } from "../hooks/useAuth";
import { type UseProductsReturn, statusColor } from "../hooks/useProducts";
import type { Product, ProductStatus } from "../types";
import { STATUS_OPTIONS } from "../types";

const CATEGORIES = [
  "Electronics",
  "Clothing",
  "Home & Kitchen",
  "Sports",
  "Beauty",
  "Books",
  "Other",
];

const emptyForm = (): Omit<Product, "id" | "createdAt"> => ({
  name: "",
  sku: "",
  price: 0,
  description: "",
  category: "Electronics",
  brand: "",
  stock: 0,
  status: "active",
  imageUrl: "",
});

interface Props {
  productsHook: UseProductsReturn;
}

export function InventoryPage({ productsHook }: Props) {
  const { role } = useAuth();
  const isAdmin = role === "admin";
  const { getFiltered, addProduct, updateProduct, deleteProduct, stats } =
    productsHook;

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const PER_PAGE = 10;

  const [filtered, setFiltered] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Product | null>(null);
  const [form, setForm] = useState(emptyForm());

  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  // Update filtered products when filters change
  useEffect(() => {
    const loadFiltered = async () => {
      setLoading(true);
      try {
        const result = await getFiltered(search, categoryFilter, statusFilter);
        setFiltered(result);
        setPage(1); // Reset to first page when filters change
      } catch (error) {
        console.error('Error loading filtered products:', error);
        setFiltered([]);
      } finally {
        setLoading(false);
      }
    };
    loadFiltered();
  }, [search, categoryFilter, statusFilter, getFiltered]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const openAdd = () => {
    setForm(emptyForm());
    setEditTarget(null);
    setFormOpen(true);
  };
  const openEdit = (p: Product) => {
    setForm({
      name: p.name,
      sku: p.sku,
      price: p.price,
      description: p.description,
      category: p.category,
      brand: p.brand,
      stock: p.stock,
      status: p.status,
      imageUrl: p.imageUrl,
    });
    setEditTarget(p);
    setFormOpen(true);
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.sku.trim()) {
      toast.error("Name and SKU are required");
      return;
    }
    if (editTarget) {
      updateProduct({ ...editTarget, ...form });
      toast.success("Product updated");
    } else {
      addProduct(form);
      toast.success("Product added");
    }
    setFormOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    deleteProduct(deleteTarget.id);
    toast.success("Product deleted");
    setDeleteTarget(null);
  };

  const set = (field: string, value: string | number) =>
    setForm((f) => ({ ...f, [field]: value }));

  return (
    <div className="p-6 space-y-5 animate-fade-in" data-ocid="inventory.page">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <h1 className="text-xl font-bold">Inventory</h1>
          <p className="text-xs text-muted-foreground">
            {filtered.length} of {stats.total} products
          </p>
        </div>
        {isAdmin && (
          <Button
            size="sm"
            onClick={openAdd}
            data-ocid="inventory.add_product.button"
            className="gap-1.5"
          >
            <Plus size={14} /> Add Product
          </Button>
        )}
      </div>

      {!isAdmin && (
        <div className="bg-muted/50 border border-border rounded-lg px-4 py-2.5 text-xs text-muted-foreground">
          👁 View only — contact an admin to make changes
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search
            size={13}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search by name, SKU, brand..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pl-8 h-8 text-xs"
            data-ocid="inventory.search_input"
          />
        </div>
        <Select
          value={categoryFilter}
          onValueChange={(v) => {
            setCategoryFilter(v);
            setPage(1);
          }}
        >
          <SelectTrigger
            className="h-8 text-xs w-full sm:w-40"
            data-ocid="inventory.category.select"
          >
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {stats.categories.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={statusFilter}
          onValueChange={(v) => {
            setStatusFilter(v);
            setPage(1);
          }}
        >
          <SelectTrigger
            className="h-8 text-xs w-full sm:w-36"
            data-ocid="inventory.status.select"
          >
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            {STATUS_OPTIONS.map((s) => (
              <SelectItem key={s.value} value={s.value}>
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Grid */}
      {paged.length === 0 ? (
        <div
          className="py-16 text-center text-muted-foreground text-sm"
          data-ocid="inventory.empty_state"
        >
          No products match your filters.
        </div>
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          data-ocid="inventory.list"
        >
          {paged.map((p, i) => (
            <div
              key={p.id}
              className="bg-card border border-border rounded-xl overflow-hidden shadow-card hover:shadow-md transition-shadow"
              data-ocid={`inventory.item.${i + 1}`}
            >
              <div className="h-40 relative overflow-hidden">
                <ProductImage
                  imageUrl={p.imageUrl}
                  name={p.name}
                  className="w-full h-full"
                />
                {p.stock < 10 && (
                  <div className="absolute top-2 right-2">
                    <Badge className="text-[10px] bg-destructive text-destructive-foreground border-0 gap-1">
                      <AlertTriangle size={9} /> Low Stock
                    </Badge>
                  </div>
                )}
              </div>
              <div className="p-3 space-y-2">
                <div className="flex items-start justify-between gap-1">
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold leading-tight truncate">
                      {p.name}
                    </p>
                    <p className="text-[10px] text-muted-foreground font-mono mt-0.5">
                      {p.sku}
                    </p>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold">
                    ${p.price.toFixed(2)}
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {p.stock} in stock
                  </span>
                </div>
                <Badge variant="secondary" className="text-[10px]">
                  {p.category}
                </Badge>
                {isAdmin && (
                  <div className="flex gap-1.5 pt-1">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 h-7 text-[11px] gap-1"
                      onClick={() => openEdit(p)}
                      data-ocid={`inventory.edit_button.${i + 1}`}
                    >
                      <Pencil size={10} /> Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 px-2 text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => setDeleteTarget(p)}
                      data-ocid={`inventory.delete_button.${i + 1}`}
                    >
                      <Trash2 size={10} />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-7 text-xs"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            data-ocid="inventory.pagination_prev"
          >
            Previous
          </Button>
          <span className="text-xs text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            className="h-7 text-xs"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            data-ocid="inventory.pagination_next"
          >
            Next
          </Button>
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent
          className="max-w-lg"
          data-ocid="inventory.product.dialog"
        >
          <DialogHeader>
            <DialogTitle>
              {editTarget ? "Edit Product" : "Add Product"}
            </DialogTitle>
            <DialogDescription>
              Fill in the product details below.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="col-span-2 space-y-1">
              <Label className="text-xs">Product Name *</Label>
              <Input
                className="h-8 text-xs"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                data-ocid="inventory.product.name.input"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">SKU *</Label>
              <Input
                className="h-8 text-xs font-mono"
                value={form.sku}
                onChange={(e) => set("sku", e.target.value)}
                data-ocid="inventory.product.sku.input"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Brand</Label>
              <Input
                className="h-8 text-xs"
                value={form.brand}
                onChange={(e) => set("brand", e.target.value)}
                data-ocid="inventory.product.brand.input"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Price</Label>
              <Input
                type="number"
                step="0.01"
                className="h-8 text-xs"
                value={form.price}
                onChange={(e) =>
                  set("price", Number.parseFloat(e.target.value) || 0)
                }
                data-ocid="inventory.product.price.input"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Stock</Label>
              <Input
                type="number"
                className="h-8 text-xs"
                value={form.stock}
                onChange={(e) =>
                  set("stock", Number.parseInt(e.target.value) || 0)
                }
                data-ocid="inventory.product.stock.input"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Category</Label>
              <Select
                value={form.category}
                onValueChange={(v) => set("category", v)}
              >
                <SelectTrigger
                  className="h-8 text-xs"
                  data-ocid="inventory.product.category.select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Status</Label>
              <Select
                value={form.status}
                onValueChange={(v) => set("status", v as ProductStatus)}
              >
                <SelectTrigger
                  className="h-8 text-xs"
                  data-ocid="inventory.product.status.select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUS_OPTIONS.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2 space-y-1">
              <Label className="text-xs">Image URL</Label>
              <Input
                className="h-8 text-xs"
                placeholder="https://..."
                value={form.imageUrl}
                onChange={(e) => set("imageUrl", e.target.value)}
                data-ocid="inventory.product.imageurl.input"
              />
            </div>
            <div className="col-span-2 space-y-1">
              <Label className="text-xs">Description</Label>
              <Textarea
                className="text-xs resize-none"
                rows={2}
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
                data-ocid="inventory.product.description.textarea"
              />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setFormOpen(false)}
              data-ocid="inventory.product.cancel_button"
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleSave}
              data-ocid="inventory.product.save_button"
            >
              {editTarget ? "Update" : "Add Product"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => {
          if (!o) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent data-ocid="inventory.delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Product?</AlertDialogTitle>
            <AlertDialogDescription>
              <strong>{deleteTarget?.name}</strong> will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="inventory.delete.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              data-ocid="inventory.delete.confirm_button"
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
