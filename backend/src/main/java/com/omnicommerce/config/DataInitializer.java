package com.omnicommerce.config;

import com.omnicommerce.entity.FieldMapping;
import com.omnicommerce.entity.PlatformExportTemplate;
import com.omnicommerce.entity.Product;
import com.omnicommerce.repository.PlatformExportTemplateRepository;
import com.omnicommerce.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final PlatformExportTemplateRepository templateRepository;

    @Override
    public void run(String... args) throws Exception {
        // Only initialize if database is empty
        if (productRepository.count() == 0) {
            initializeProducts();
        }

        if (templateRepository.count() == 0) {
            initializeTemplates();
        }
    }

    private void initializeProducts() {
        List<Product> products = Arrays.asList(
            createProduct("Sony WH-1000XM5 Headphones", "SNY-WH1000XM5-BLK", 349.99,
                "Industry-leading noise cancelling with 30-hour battery life and multipoint connection.",
                "Electronics", "Sony", 45, "active",
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop"),

            createProduct("Samsung 4K Smart TV 55\"", "SAM-TV55-4K-BLK", 699.99,
                "Crystal UHD 4K, HDR10+, Smart TV with Alexa built-in and gaming mode.",
                "Electronics", "Samsung", 12, "active",
                "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop"),

            createProduct("Nike Air Max 270", "NKE-AM270-WHT-42", 129.99,
                "Max Air unit in the heel delivers all-day comfort with bold style.",
                "Clothing", "Nike", 78, "active",
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop"),

            createProduct("Levi's 501 Original Jeans", "LEV-501-32-32-BLU", 69.99,
                "The original straight fit jeans. Button fly, 100% cotton denim.",
                "Clothing", "Levi's", 156, "active",
                "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop"),

            createProduct("KitchenAid Stand Mixer", "KAD-KSM150-RED", 449.99,
                "5-quart tilt-head stand mixer with 10 speeds and planetary mixing action.",
                "Home & Kitchen", "KitchenAid", 8, "active",
                "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop"),

            createProduct("Instant Pot Duo 7-in-1", "INP-DUO7-6QT", 89.99,
                "7-in-1 multi-use pressure cooker: pressure cook, slow cook, rice cooker, steamer, sauté, yogurt maker, warmer.",
                "Home & Kitchen", "Instant Pot", 34, "active",
                "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=300&fit=crop"),

            createProduct("Yoga Mat Premium", "YGM-PRE-PRP-6MM", 45.99,
                "Extra thick 6mm non-slip yoga mat with alignment lines. TPE eco-friendly material.",
                "Sports", "Manduka", 92, "active",
                "https://images.unsplash.com/photo-1601925228991-6d3bfb460de9?w=400&h=300&fit=crop"),

            createProduct("Garmin Forerunner 245", "GRM-FR245-BLK", 299.99,
                "GPS running smartwatch with training load focus and recovery advisor.",
                "Sports", "Garmin", 23, "active",
                "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&h=300&fit=crop"),

            createProduct("The Ordinary Niacinamide 10%", "TOD-NIA10-30ML", 12.99,
                "High-strength vitamin and mineral blemish formula. 10% Niacinamide + 1% Zinc.",
                "Beauty", "The Ordinary", 203, "active",
                "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=300&fit=crop"),

            createProduct("Dyson Airwrap Styler", "DYS-AW-CMP-PRO", 549.99,
                "Complete Airwrap multi-styler with Coanda airflow technology. Styles without extreme heat.",
                "Beauty", "Dyson", 7, "active",
                "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&h=300&fit=crop"),

            createProduct("Atomic Habits", "BK-ATOMHAB-JAC", 16.99,
                "An Easy and Proven Way to Build Good Habits and Break Bad Ones by James Clear.",
                "Books", "Penguin Random House", 312, "active",
                "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop"),

            createProduct("Apple AirPods Pro (2nd Gen)", "APL-APP2-WHT", 249.99,
                "Active Noise Cancellation, Adaptive Transparency, Personalized Spatial Audio with H2 chip.",
                "Electronics", "Apple", 67, "draft",
                "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400&h=300&fit=crop"),

            createProduct("Adidas Ultraboost 22", "ADI-UB22-BLK-43", 189.99,
                "Responsive Boost midsole with Primeknit+ upper. Designed for long-distance running.",
                "Clothing", "Adidas", 41, "inactive",
                "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=300&fit=crop"),

            createProduct("Lodge Cast Iron Skillet 10\"", "LDG-CI10-BLK", 39.99,
                "Pre-seasoned 10.25 inch cast iron skillet. Works on all cooking surfaces including induction.",
                "Home & Kitchen", "Lodge", 58, "active",
                "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop"),

            createProduct("Resistance Bands Set (5 levels)", "RBS-5LV-MUL", 24.99,
                "Set of 5 resistance bands (5-50 lbs) made from 100% natural latex. Includes carry bag.",
                "Sports", "TheraBand", 6, "active",
                "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=400&h=300&fit=crop")
        );

        productRepository.saveAll(products);
        System.out.println("Initialized " + products.size() + " products in the database");
    }

    private void initializeTemplates() {
        // Create templates with field mappings
        PlatformExportTemplate amazonTemplate = new PlatformExportTemplate();
        amazonTemplate.setName("Amazon Marketplace");
        amazonTemplate.setFieldMappings(Arrays.asList(
            createFieldMapping("name", "Title", amazonTemplate),
            createFieldMapping("sku", "ASIN/SKU", amazonTemplate),
            createFieldMapping("price", "Your Price", amazonTemplate),
            createFieldMapping("stock", "Quantity", amazonTemplate),
            createFieldMapping("category", "Product Type", amazonTemplate),
            createFieldMapping("brand", "Brand Name", amazonTemplate),
            createFieldMapping("description", "Product Description", amazonTemplate)
        ));

        PlatformExportTemplate flipkartTemplate = new PlatformExportTemplate();
        flipkartTemplate.setName("Flipkart Seller");
        flipkartTemplate.setFieldMappings(Arrays.asList(
            createFieldMapping("name", "Product Name", flipkartTemplate),
            createFieldMapping("sku", "Seller SKU", flipkartTemplate),
            createFieldMapping("price", "MRP", flipkartTemplate),
            createFieldMapping("stock", "Available Qty", flipkartTemplate),
            createFieldMapping("category", "Category", flipkartTemplate),
            createFieldMapping("brand", "Brand", flipkartTemplate)
        ));

        PlatformExportTemplate customTemplate = new PlatformExportTemplate();
        customTemplate.setName("Custom Export");
        customTemplate.setFieldMappings(Arrays.asList(
            createFieldMapping("name", "product_name", customTemplate),
            createFieldMapping("sku", "sku_code", customTemplate),
            createFieldMapping("price", "selling_price", customTemplate),
            createFieldMapping("stock", "inventory", customTemplate),
            createFieldMapping("category", "cat", customTemplate),
            createFieldMapping("brand", "brand", customTemplate),
            createFieldMapping("imageUrl", "image_url", customTemplate),
            createFieldMapping("description", "desc", customTemplate)
        ));

        List<PlatformExportTemplate> templates = Arrays.asList(amazonTemplate, flipkartTemplate, customTemplate);
        templateRepository.saveAll(templates);
        System.out.println("Initialized " + templates.size() + " templates in the database");
    }

    private Product createProduct( String name, String sku, double price, String description,
                                String category, String brand, int stock, String status, String imageUrl) {
        Product product = new Product();
       
        product.setName(name);
        product.setSku(sku);
        product.setPrice(price);
        product.setDescription(description);
        product.setCategory(category);
        product.setBrand(brand);
        product.setStock(stock);
        product.setStatus(status);
        product.setImages(Arrays.asList(imageUrl));
        return product;
    }

    private FieldMapping createFieldMapping(String systemField, String platformField, PlatformExportTemplate template) {
        FieldMapping mapping = new FieldMapping();
        mapping.setSystemField(systemField);
        mapping.setPlatformField(platformField);
        mapping.setTemplate(template);
        return mapping;
    }
}