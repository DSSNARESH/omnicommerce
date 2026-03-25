package com.omnicommerce.service;

import com.omnicommerce.entity.DashboardStats;
import com.omnicommerce.entity.Product;
import com.omnicommerce.exception.ResourceNotFoundException;
import com.omnicommerce.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class ProductService {
    private final ProductRepository productRepository;

    public Product addProduct(Product product) {
        return productRepository.save(product);
    }

    public void updateProduct(Product product) {
        if (!productRepository.existsById(product.getId())) {
            throw new ResourceNotFoundException("Product not found with id: " + product.getId());
        }
        productRepository.save(product);
    }

    public void deleteProduct(Integer id) {
        if (!productRepository.existsById(id)) {
            throw new ResourceNotFoundException("Product not found with id: " + id);
        }
        productRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public Product getProduct(Integer id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Product> getFilteredProducts(String searchQuery, String category, String status) {
        if (searchQuery == null && category == null && status == null) {
            return productRepository.findAll();
        }
        return productRepository.searchProducts(searchQuery, category, status);
    }

    @Transactional(readOnly = true)
    public DashboardStats getDashboardStats() {
        long total = productRepository.count();
        long active = productRepository.countByStatus("active");
        long outOfStock = productRepository.countByStatus("out_of_stock");
        long lowStock = productRepository.countByStockLessThanAndStatusNot(10, "out_of_stock");

        return new DashboardStats(total, active, lowStock, outOfStock);
    }
}
