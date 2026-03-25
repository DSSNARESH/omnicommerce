# Frontend Migration to Spring Boot APIs

## Overview

The frontend has been updated to use the Spring Boot REST APIs instead of mock data. All data now comes from the backend server running on `http://localhost:8080`.

## Changes Made

### 1. **mockData.ts** - Updated with API Services
Previously: Static mock arrays (`MOCK_PRODUCTS`, `MOCK_TEMPLATES`)
Now: Async API functions that call the Spring Boot backend

**New exports:**
```typescript
// Product APIs
export async function getProducts(): Promise<Product[]>
export async function getProduct(id: string): Promise<Product | null>
export async function searchProducts(query?: string, category?: string, status?: string): Promise<Product[]>
export async function createProduct(product: Omit<Product, 'id' | 'createdAt'>): Promise<Product | null>
export async function updateProduct(id: string, product: Partial<Product>): Promise<boolean>
export async function deleteProduct(id: string): Promise<boolean>
export async function getDashboardStats()

// Template APIs
export async function getTemplates(): Promise<ExportTemplate[]>
export async function getTemplate(id: string): Promise<ExportTemplate | null>
export async function createTemplate(template: Omit<ExportTemplate, 'id' | 'createdAt'>): Promise<ExportTemplate | null>
export async function updateTemplate(id: string, template: Partial<ExportTemplate>): Promise<boolean>
export async function deleteTemplate(id: string): Promise<boolean>
```

### 2. **useProducts.ts** Hook - Updated to use APIs
- Now fetches products from Spring Boot on component mount
- All product operations (add, update, delete) call the backend APIs
- Added `loading` state to track API calls
- Added `refresh` function to manually refetch products
- Maintains same return interface for backward compatibility

**Usage:**
```typescript
export function useProducts() {
  const {
    products,      // Product[]
    addProduct,    // async (data) => Product | null
    updateProduct, // async (updated) => void
    deleteProduct, // async (id) => void
    bulkAddProducts, // async (items) => Product[]
    getFiltered,   // async (search, category, status) => Product[]
    stats,         // { total, active, lowStock, totalSkus, categories }
    loading,       // boolean - NEW
    refresh,       // () => Promise<void> - NEW
  } = useProducts();
}
```

### 3. **useTemplates.ts** Hook - Updated to use APIs
- Fetches templates from Spring Boot on mount
- All template operations call the backend APIs
- Added `loading` state and `refresh` function
- Maintains same return interface

**Usage:**
```typescript
export function useTemplates() {
  const {
    templates,       // ExportTemplate[]
    addTemplate,     // async (data) => ExportTemplate | null
    updateTemplate,  // async (updated) => void
    deleteTemplate,  // async (id) => void
    loading,         // boolean - NEW
    refresh,         // () => Promise<void> - NEW
  } = useTemplates();
}
```

## Data Transformation

The frontend types differ slightly from Spring Boot's response format. Automatic transformation happens:

### Product Transformation
| Spring Boot | Frontend | Notes |
|-------------|----------|-------|
| `images[]` | `imageUrl` | Takes first image URL |
| Missing `brand` | Uses `category` | Fallback for brand |
| `createdAt` (ISO string) | `createdAt` (number) | Converted to timestamp |

### Template Transformation
| Spring Boot | Frontend | Notes |
|-------------|----------|-------|
| `systemField` | `sourceField` | Field mapping sources |
| `platformField` | `targetColumn` | Field mapping targets |
| Template name | `platform` | Extracted from name |

## API Endpoint Mapping

| Frontend Function | HTTP Method | Spring Boot Endpoint |
|------------------|-------------|----------------------|
| `getProducts()` | GET | `/api/products` |
| `getProduct(id)` | GET | `/api/products/{id}` |
| `searchProducts()` | GET | `/api/products/search?query=&category=&status=` |
| `createProduct()` | POST | `/api/products` |
| `updateProduct()` | PUT | `/api/products/{id}` |
| `deleteProduct()` | DELETE | `/api/products/{id}` |
| `getDashboardStats()` | GET | `/api/products/stats/dashboard` |
| `getTemplates()` | GET | `/api/templates` |
| `getTemplate(id)` | GET | `/api/templates/{id}` |
| `createTemplate()` | POST | `/api/templates` |
| `updateTemplate()` | PUT | `/api/templates/{id}` |
| `deleteTemplate()` | DELETE | `/api/templates/{id}` |

## Running the Stack

### 1. Start the Backend
```bash
cd backend
mvn spring-boot:run
# or use the provided scripts:
# Windows: run-windows.bat
# Unix/macOS: ./run-unix.sh
```
Backend will be available at: `http://localhost:8080`

### 2. Start the Frontend
```bash
cd src/frontend
pnpm install
pnpm dev
```
Frontend will be available at: `http://localhost:5173` (Vite) or configured port

## Component Usage Changes

### Before (Mock Data)
```typescript
function MyComponent() {
  const { products } = useProducts();
  
  return (
    <div>
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
```

### After (Spring Boot APIs)
```typescript
function MyComponent() {
  const { products, loading } = useProducts();
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <div>
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
```

## Async Updates

Since operations are now async, components that perform mutations should handle the promises:

```typescript
async function handleAddProduct(productData) {
  const newProduct = await addProduct(productData);
  if (newProduct) {
    // Show success message
    toast.success('Product added successfully');
  } else {
    // Show error message
    toast.error('Failed to add product');
  }
}
```

## Error Handling

All API functions have built-in error handling:
- Network errors are logged to console
- Functions return `null` or `false` on error
- Components can check return values to handle errors

## Fallback Mock Data

The `mockData.ts` file still exports `MOCK_PRODUCTS` and `MOCK_TEMPLATES` for development/testing without a backend.

## Configuration

### API Base URL
Currently hardcoded to: `http://localhost:8080/api`

To change the backend URL, edit in `src/frontend/src/data/mockData.ts`:
```typescript
const API_BASE_URL = 'http://your-backend-url/api';
```

## CORS Configuration

The backend is configured to accept requests from:
- `http://localhost:3000`
- `http://localhost:8000`
- `http://localhost:5173`
- `http://127.0.0.1:*`

If running the frontend on a different port, add it to `CorsConfig.java` in the backend.

## Environment Setup

### Required Services
- ✅ Spring Boot Backend (Port 8080)
- ✅ Frontend (Port 5173 or configured)
- ✅ Java 17+ (for backend)
- ✅ Node.js 16+ (for frontend)

### Optional
- H2 Console: `http://localhost:8080/h2-console` (for database inspection)

## Debugging

### Check Backend Connection
```typescript
// Test in browser console
fetch('http://localhost:8080/api/products')
  .then(r => r.json())
  .then(console.log);
```

### Enable Verbose Logging
Edit `mockData.ts` and uncomment console.error calls (already in place)

## Summary of Benefits

| Aspect | Mock Data | Spring Boot APIs |
|--------|-----------|------------------|
| **Data Persistence** | localStorage only | Database persistence |
| **Multi-user Support** | No (local only) | Yes |
| **Real-time Updates** | No | Yes (with websockets in future) |
| **Data Validation** | Frontend only | Backend validation + DB constraints |
| **Scalability** | Limited | Full scalability |
| **Production Ready** | No | Yes |

## Next Steps

1. Test all CRUD operations with the backend
2. Verify database contains created data by checking H2 console
3. Test filtering and search functionality
4. Review error handling in components
5. Add loading states to UI
6. Implement toast notifications for user feedback
7. Consider adding retry logic for failed API calls
8. Add request timeouts for better UX
