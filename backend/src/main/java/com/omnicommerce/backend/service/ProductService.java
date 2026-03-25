package com.omnicommerce.backend.service;

import com.omnicommerce.backend.model.Product;
import com.omnicommerce.backend.repository.ProductRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getAllProducts(String keyword) {
        if (keyword == null || keyword.isBlank()) {
            return productRepository.findAll();
        }
        return productRepository.findByNameContainingIgnoreCase(keyword.trim());
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Product not found with id: " + id));
    }

    public Product createProduct(Product product) {
        return productRepository.save(product);
    }

    public Product updateProduct(Long id, Product incomingProduct) {
        Product existing = getProductById(id);
        existing.setName(incomingProduct.getName());
        existing.setCategory(incomingProduct.getCategory());
        existing.setPrice(incomingProduct.getPrice());
        existing.setStock(incomingProduct.getStock());
        existing.setDescription(incomingProduct.getDescription());
        return productRepository.save(existing);
    }

    public void deleteProduct(Long id) {
        Product existing = getProductById(id);
        productRepository.delete(existing);
    }
}
