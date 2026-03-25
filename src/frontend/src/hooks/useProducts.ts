import { useCallback, useState } from "react";
import { MOCK_PRODUCTS } from "../data/mockData";
import type { Product, ProductStatus } from "../types";

const LS_KEY = "omnicommerce_products";

function loadProducts(): Product[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) {
      saveProducts(MOCK_PRODUCTS);
      return MOCK_PRODUCTS;
    }
    return JSON.parse(raw) as Product[];
  } catch {
    return MOCK_PRODUCTS;
  }
}

function saveProducts(products: Product[]) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(products));
  } catch {}
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(() => loadProducts());

  const addProduct = useCallback((data: Omit<Product, "id" | "createdAt">) => {
    const product: Product = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    setProducts((prev) => {
      const next = [...prev, product];
      saveProducts(next);
      return next;
    });
    return product;
  }, []);

  const updateProduct = useCallback((updated: Product) => {
    setProducts((prev) => {
      const next = prev.map((p) => (p.id === updated.id ? updated : p));
      saveProducts(next);
      return next;
    });
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => {
      const next = prev.filter((p) => p.id !== id);
      saveProducts(next);
      return next;
    });
  }, []);

  const bulkAddProducts = useCallback(
    (items: Omit<Product, "id" | "createdAt">[]) => {
      const newItems = items.map((d) => ({
        ...d,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
      }));
      setProducts((prev) => {
        const next = [...prev, ...newItems];
        saveProducts(next);
        return next;
      });
      return newItems;
    },
    [],
  );

  const getFiltered = useCallback(
    (search: string, category: string, status: string): Product[] => {
      return products.filter((p) => {
        const q = search.toLowerCase();
        const matchSearch =
          !search ||
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q);
        const matchCategory =
          !category || category === "all" || p.category === category;
        const matchStatus = !status || status === "all" || p.status === status;
        return matchSearch && matchCategory && matchStatus;
      });
    },
    [products],
  );

  const stats = {
    total: products.length,
    active: products.filter((p) => p.status === "active").length,
    lowStock: products.filter((p) => p.stock > 0 && p.stock < 10).length,
    totalSkus: new Set(products.map((p) => p.sku)).size,
    categories: [...new Set(products.map((p) => p.category))].sort(),
  };

  return {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    bulkAddProducts,
    getFiltered,
    stats,
  };
}

export type UseProductsReturn = ReturnType<typeof useProducts>;

export function statusColor(status: ProductStatus): string {
  switch (status) {
    case "active":
      return "bg-success/15 text-success border-success/30";
    case "inactive":
      return "bg-destructive/15 text-destructive border-destructive/30";
    case "draft":
      return "bg-warning/15 text-warning-foreground border-warning/30";
  }
}
