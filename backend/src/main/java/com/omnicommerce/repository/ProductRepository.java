package com.omnicommerce.repository;

import com.omnicommerce.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Integer> {
    List<Product> findByCategory(String category);

    List<Product> findByStatus(String status);

    @Query("SELECT p FROM Product p WHERE " +
            "(LOWER(p.name) LIKE LOWER(CONCAT('%', :searchQuery, '%')) OR " +
            "LOWER(p.sku) LIKE LOWER(CONCAT('%', :searchQuery, '%')) OR " +
            "LOWER(p.description) LIKE LOWER(CONCAT('%', :searchQuery, '%')))" +
            "AND (:category IS NULL OR p.category = :category)" +
            "AND (:status IS NULL OR p.status = :status)")
    List<Product> searchProducts(
            @Param("searchQuery") String searchQuery,
            @Param("category") String category,
            @Param("status") String status
    );

    long countByStatus(String status);

    long countByStockLessThanAndStatusNot(Integer stock, String status);

	boolean existsById(Integer id);
}
