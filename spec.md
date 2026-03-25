# OmniCommerce

## Current State
Fresh rebuild — no existing source files. Previous version had issues with blank UI, image display, and product editing.

## Requested Changes (Diff)

### Add
- Full OmniCommerce app from scratch with all features working correctly
- Hardcoded login (admin/admin123, viewer/viewer123) with role-based access
- 15 mock products with real image URLs across varied categories
- Dashboard with metric cards (total products, low stock, active listings, revenue estimate) and inventory summary table
- Inventory page: product grid/table with search, category filter, status filter, pagination
- Product add/edit modal (admin only) with all fields including image URL
- CSV import with column mapping UI and preview (admin only)
- CSV export with platform templates (Amazon, Flipkart, Custom)
- Templates page to manage and customize export templates
- Settings page

### Modify
- N/A (fresh build)

### Remove
- N/A (fresh build)

## Implementation Plan
1. Generate Motoko backend with product CRUD and template management
2. Build React frontend with all modules: Login, Dashboard, Inventory, Import, Export, Templates, Settings
3. Pre-load 15 mock products with Unsplash image URLs
4. Implement AuthContext with role-based access (admin/viewer)
5. CSV import: file upload, column mapping, preview, confirm import
6. CSV export: select platform template, preview mapped fields, download CSV
7. Template management: view/edit/create export field mappings
