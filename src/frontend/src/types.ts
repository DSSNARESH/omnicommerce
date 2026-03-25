export type ProductStatus = "active" | "inactive" | "draft";

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  description: string;
  category: string;
  brand: string;
  stock: number;
  status: ProductStatus;
  imageUrl: string;
  createdAt: number;
}

export interface FieldMapping {
  sourceField: string;
  targetColumn: string;
}

export interface ExportTemplate {
  id: string;
  name: string;
  platform: string;
  fieldMappings: FieldMapping[];
  createdAt: number;
}

export type NavPage =
  | "dashboard"
  | "inventory"
  | "import"
  | "export"
  | "templates"
  | "settings";

export const PRODUCT_FIELDS = [
  "name",
  "sku",
  "category",
  "price",
  "stock",
  "status",
  "brand",
  "description",
  "imageUrl",
] as const;
export type ProductField = (typeof PRODUCT_FIELDS)[number];

export const STATUS_OPTIONS: { value: ProductStatus; label: string }[] = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "draft", label: "Draft" },
];
