export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface PlatformExportTemplate {
    id: string;
    name: string;
    createdAt: bigint;
    requiredFields: Array<string>;
    fieldMappings: Array<FieldMapping>;
}
export interface FieldMapping {
    systemField: string;
    platformField: string;
}
export interface DashboardStats {
    total: bigint;
    active: bigint;
    outOfStock: bigint;
    lowStock: bigint;
}
export interface Product {
    id: string;
    sku: string;
    status: string;
    name: string;
    createdAt: bigint;
    description: string;
    stock: bigint;
    category: string;
    price: number;
    images: Array<ExternalBlob>;
}
export interface backendInterface {
    addProduct(product: Product): Promise<Product>;
    addTemplate(template: PlatformExportTemplate): Promise<PlatformExportTemplate>;
    deleteProduct(id: string): Promise<void>;
    deleteTemplate(id: string): Promise<void>;
    getDashboardStats(): Promise<DashboardStats>;
    getFilteredProducts(searchQuery: string | null, category: string | null, status: string | null): Promise<Array<Product>>;
    getProduct(id: string): Promise<Product>;
    getProducts(): Promise<Array<Product>>;
    getTemplate(id: string): Promise<PlatformExportTemplate>;
    getTemplates(): Promise<Array<PlatformExportTemplate>>;
    updateProduct(product: Product): Promise<void>;
    updateTemplate(template: PlatformExportTemplate): Promise<void>;
}
