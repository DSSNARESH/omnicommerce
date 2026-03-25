import { useCallback, useEffect, useState } from "react";
import { 
  getProducts, 
  createProduct as apiCreateProduct,
  updateProduct as apiUpdateProduct,
  deleteProduct as apiDeleteProduct,
  searchProducts as apiSearchProducts,
  getDashboardStats
} from "../data/mockData";
import type { Product, ProductStatus } from "../types";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Load products on mount
  useEffect(() => {
    loadProductsFromAPI();
  }, []);

  const loadProductsFromAPI = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getProducts();
      setProducts(data || []);
    } catch (error) {
      console.error('Error loading products:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const addProduct = useCallback(async (data: Omit<Product, "id" | "createdAt">) => {
    try {
      const newProduct = await apiCreateProduct(data);
      if (newProduct) {
        setProducts((prev) => [...prev, newProduct]);
        return newProduct;
      }
    } catch (error) {
      console.error('Error adding product:', error);
    }
    return null;
  }, []);

  const updateProduct = useCallback(async (updated: Product) => {
    try {
      const success = await apiUpdateProduct(updated.id, updated);
      if (success) {
        setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      }
    } catch (error) {
      console.error('Error updating product:', error);
    }
  }, []);

  const deleteProduct = useCallback(async (id: string) => {
    try {
      const success = await apiDeleteProduct(id);
      if (success) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
      }
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  }, []);

  const bulkAddProducts = useCallback(
    async (items: Omit<Product, "id" | "createdAt">[]) => {
      const results: Product[] = [];
      for (const item of items) {
        try {
          const newProduct = await apiCreateProduct(item);
          if (newProduct) {
            results.push(newProduct);
            setProducts((prev) => [...prev, newProduct]);
          }
        } catch (error) {
          console.error('Error bulk adding product:', error);
        }
      }
      return results;
    },
    [],
  );

  const getFiltered = useCallback(
    async (search: string, category: string, status: string): Promise<Product[]> => {
      try {
        const filtered = await apiSearchProducts(
          search || undefined,
          category && category !== "all" ? category : undefined,
          status && status !== "all" ? status : undefined
        );
        return filtered || [];
      } catch (error) {
        console.error('Error filtering products:', error);
        return [];
      }
    },
    [],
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
    loading,
    refresh: loadProductsFromAPI,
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
