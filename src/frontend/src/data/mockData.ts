import type { ExportTemplate, Product } from "../types";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Sony WH-1000XM5 Headphones",
    sku: "SNY-WH1000XM5-BLK",
    price: 349.99,
    description:
      "Industry-leading noise cancelling with 30-hour battery life and multipoint connection.",
    category: "Electronics",
    brand: "Sony",
    stock: 45,
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
    createdAt: Date.now() - 86400000 * 14,
  },
  {
    id: "p2",
    name: 'Samsung 4K Smart TV 55"',
    sku: "SAM-TV55-4K-BLK",
    price: 699.99,
    description:
      "Crystal UHD 4K, HDR10+, Smart TV with Alexa built-in and gaming mode.",
    category: "Electronics",
    brand: "Samsung",
    stock: 12,
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop",
    createdAt: Date.now() - 86400000 * 13,
  },
  {
    id: "p3",
    name: "Nike Air Max 270",
    sku: "NKE-AM270-WHT-42",
    price: 129.99,
    description:
      "Max Air unit in the heel delivers all-day comfort with bold style.",
    category: "Clothing",
    brand: "Nike",
    stock: 78,
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
    createdAt: Date.now() - 86400000 * 12,
  },
  {
    id: "p4",
    name: "Levi's 501 Original Jeans",
    sku: "LEV-501-32-32-BLU",
    price: 69.99,
    description:
      "The original straight fit jeans. Button fly, 100% cotton denim.",
    category: "Clothing",
    brand: "Levi's",
    stock: 156,
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop",
    createdAt: Date.now() - 86400000 * 11,
  },
  {
    id: "p5",
    name: "KitchenAid Stand Mixer",
    sku: "KAD-KSM150-RED",
    price: 449.99,
    description:
      "5-quart tilt-head stand mixer with 10 speeds and planetary mixing action.",
    category: "Home & Kitchen",
    brand: "KitchenAid",
    stock: 8,
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
    createdAt: Date.now() - 86400000 * 10,
  },
  {
    id: "p6",
    name: "Instant Pot Duo 7-in-1",
    sku: "INP-DUO7-6QT",
    price: 89.99,
    description:
      "7-in-1 multi-use pressure cooker: pressure cook, slow cook, rice cooker, steamer, sauté, yogurt maker, warmer.",
    category: "Home & Kitchen",
    brand: "Instant Pot",
    stock: 34,
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=300&fit=crop",
    createdAt: Date.now() - 86400000 * 9,
  },
  {
    id: "p7",
    name: "Yoga Mat Premium",
    sku: "YGM-PRE-PRP-6MM",
    price: 45.99,
    description:
      "Extra thick 6mm non-slip yoga mat with alignment lines. TPE eco-friendly material.",
    category: "Sports",
    brand: "Manduka",
    stock: 92,
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1601925228991-6d3bfb460de9?w=400&h=300&fit=crop",
    createdAt: Date.now() - 86400000 * 8,
  },
  {
    id: "p8",
    name: "Garmin Forerunner 245",
    sku: "GRM-FR245-BLK",
    price: 299.99,
    description:
      "GPS running smartwatch with training load focus and recovery advisor.",
    category: "Sports",
    brand: "Garmin",
    stock: 23,
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&h=300&fit=crop",
    createdAt: Date.now() - 86400000 * 7,
  },
  {
    id: "p9",
    name: "The Ordinary Niacinamide 10%",
    sku: "TOD-NIA10-30ML",
    price: 12.99,
    description:
      "High-strength vitamin and mineral blemish formula. 10% Niacinamide + 1% Zinc.",
    category: "Beauty",
    brand: "The Ordinary",
    stock: 203,
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=300&fit=crop",
    createdAt: Date.now() - 86400000 * 6,
  },
  {
    id: "p10",
    name: "Dyson Airwrap Styler",
    sku: "DYS-AW-CMP-PRO",
    price: 549.99,
    description:
      "Complete Airwrap multi-styler with Coanda airflow technology. Styles without extreme heat.",
    category: "Beauty",
    brand: "Dyson",
    stock: 7,
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&h=300&fit=crop",
    createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: "p11",
    name: "Atomic Habits",
    sku: "BK-ATOMHAB-JAC",
    price: 16.99,
    description:
      "An Easy and Proven Way to Build Good Habits and Break Bad Ones by James Clear.",
    category: "Books",
    brand: "Penguin Random House",
    stock: 312,
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop",
    createdAt: Date.now() - 86400000 * 4,
  },
  {
    id: "p12",
    name: "Apple AirPods Pro (2nd Gen)",
    sku: "APL-APP2-WHT",
    price: 249.99,
    description:
      "Active Noise Cancellation, Adaptive Transparency, Personalized Spatial Audio with H2 chip.",
    category: "Electronics",
    brand: "Apple",
    stock: 67,
    status: "draft",
    imageUrl:
      "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400&h=300&fit=crop",
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: "p13",
    name: "Adidas Ultraboost 22",
    sku: "ADI-UB22-BLK-43",
    price: 189.99,
    description:
      "Responsive Boost midsole with Primeknit+ upper. Designed for long-distance running.",
    category: "Clothing",
    brand: "Adidas",
    stock: 41,
    status: "inactive",
    imageUrl:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=300&fit=crop",
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: "p14",
    name: 'Lodge Cast Iron Skillet 10"',
    sku: "LDG-CI10-BLK",
    price: 39.99,
    description:
      "Pre-seasoned 10.25 inch cast iron skillet. Works on all cooking surfaces including induction.",
    category: "Home & Kitchen",
    brand: "Lodge",
    stock: 58,
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    createdAt: Date.now() - 86400000,
  },
  {
    id: "p15",
    name: "Resistance Bands Set (5 levels)",
    sku: "RBS-5LV-MUL",
    price: 24.99,
    description:
      "Set of 5 resistance bands (5-50 lbs) made from 100% natural latex. Includes carry bag.",
    category: "Sports",
    brand: "TheraBand",
    stock: 6,
    status: "active",
    imageUrl:
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=400&h=300&fit=crop",
    createdAt: Date.now(),
  },
];

export const MOCK_TEMPLATES: ExportTemplate[] = [
  {
    id: "t1",
    name: "Amazon Marketplace",
    platform: "Amazon",
    fieldMappings: [
      { sourceField: "name", targetColumn: "Title" },
      { sourceField: "sku", targetColumn: "ASIN/SKU" },
      { sourceField: "price", targetColumn: "Your Price" },
      { sourceField: "stock", targetColumn: "Quantity" },
      { sourceField: "category", targetColumn: "Product Type" },
      { sourceField: "brand", targetColumn: "Brand Name" },
      { sourceField: "description", targetColumn: "Product Description" },
    ],
    createdAt: Date.now() - 86400000 * 30,
  },
  {
    id: "t2",
    name: "Flipkart Seller",
    platform: "Flipkart",
    fieldMappings: [
      { sourceField: "name", targetColumn: "Product Name" },
      { sourceField: "sku", targetColumn: "Seller SKU" },
      { sourceField: "price", targetColumn: "MRP" },
      { sourceField: "stock", targetColumn: "Available Qty" },
      { sourceField: "category", targetColumn: "Category" },
      { sourceField: "brand", targetColumn: "Brand" },
    ],
    createdAt: Date.now() - 86400000 * 20,
  },
  {
    id: "t3",
    name: "Custom Export",
    platform: "Custom",
    fieldMappings: [
      { sourceField: "name", targetColumn: "product_name" },
      { sourceField: "sku", targetColumn: "sku_code" },
      { sourceField: "price", targetColumn: "selling_price" },
      { sourceField: "stock", targetColumn: "inventory" },
      { sourceField: "category", targetColumn: "cat" },
      { sourceField: "brand", targetColumn: "brand" },
      { sourceField: "imageUrl", targetColumn: "image_url" },
      { sourceField: "description", targetColumn: "desc" },
    ],
    createdAt: Date.now() - 86400000 * 10,
  },
];
