# Motoko to Spring Boot Conversion Summary

## Conversion Overview

The Motoko canister `main.mo` has been fully converted to Spring Boot REST APIs. Below is a detailed mapping between the original Motoko functions and their Spring Boot API equivalents.

## Motoko → Spring Boot Conversion Table

### Product Management

| Motoko Function | HTTP Method | Spring Boot Endpoint | Controller Method |
|-----------------|-------------|----------------------|-------------------|
| `addProduct(product: Product)` | POST | `/api/products` | `ProductController.addProduct()` |
| `updateProduct(product: Product)` | PUT | `/api/products/{id}` | `ProductController.updateProduct()` |
| `deleteProduct(id: Text)` | DELETE | `/api/products/{id}` | `ProductController.deleteProduct()` |
| `getProduct(id: Text)` | GET | `/api/products/{id}` | `ProductController.getProduct()` |
| `getProducts()` | GET | `/api/products` | `ProductController.getAllProducts()` |
| `getFilteredProducts()` | GET | `/api/products/search?query=&category=&status=` | `ProductController.searchProducts()` |
| `getDashboardStats()` | GET | `/api/products/stats/dashboard` | `ProductController.getDashboardStats()` |

### Template Management

| Motoko Function | HTTP Method | Spring Boot Endpoint | Controller Method |
|-----------------|-------------|----------------------|-------------------|
| `addTemplate(template)` | POST | `/api/templates` | `TemplateController.addTemplate()` |
| `updateTemplate(template)` | PUT | `/api/templates/{id}` | `TemplateController.updateTemplate()` |
| `deleteTemplate(id)` | DELETE | `/api/templates/{id}` | `TemplateController.deleteTemplate()` |
| `getTemplate(id)` | GET | `/api/templates/{id}` | `TemplateController.getTemplate()` |
| `getTemplates()` | GET | `/api/templates` | `TemplateController.getAllTemplates()` |

### User Profile Management

| Motoko Function | HTTP Method | Spring Boot Endpoint | Controller Method |
|-----------------|-------------|----------------------|-------------------|
| `getCallerUserProfile()` | GET | `/api/users/profile/{userId}` | `UserProfileController.getUserProfile()` |
| `getUserProfile(user)` | GET | `/api/users/profile/{userId}` | `UserProfileController.getUserProfile()` |
| `saveCallerUserProfile(profile)` | POST | `/api/users/profile` | `UserProfileController.saveUserProfile()` |

## Type Conversions

### Product Type

**Motoko:**
```motoko
type Product = {
  id : Text;
  name : Text;
  sku : Text;
  price : Float;
  description : Text;
  category : Text;
  images : [Storage.ExternalBlob];
  stock : Nat;
  status : Text;
  createdAt : Int;
};
```

**Spring Boot (Entity):**
```java
@Entity
public class Product {
    @Id
    private String id;
    private String name;
    private String sku;
    private Double price;
    private String description;
    private String category;
    private List<String> images;
    private Integer stock;
    private String status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
```

### PlatformExportTemplate Type

**Motoko:**
```motoko
type PlatformExportTemplate = {
  id : Text;
  name : Text;
  fieldMappings : [FieldMapping];
  requiredFields : [Text];
  createdAt : Int;
};
```

**Spring Boot (Entity):**
```java
@Entity
public class PlatformExportTemplate {
    @Id
    private String id;
    private String name;
    @OneToMany(cascade = CascadeType.ALL)
    private List<FieldMapping> fieldMappings;
    private List<String> requiredFields;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
```

### UserProfile Type

**Motoko:**
```motoko
type UserProfile = {
  name : Text;
};
```

**Spring Boot (Entity):**
```java
@Entity
public class UserProfile {
    @Id
    private String userId;
    private String name;
    private Long createdAt;
    private Long updatedAt;
}
```

### DashboardStats Type

**Motoko:**
```motoko
type DashboardStats = {
  total : Nat;
  active : Nat;
  lowStock : Nat;
  outOfStock : Nat;
};
```

**Spring Boot:**
```java
public class DashboardStats {
    private Long total;
    private Long active;
    private Long lowStock;
    private Long outOfStock;
}
```

## Key Architecture Changes

### 1. Storage Layer
- **Motoko:** In-memory `Map<Text, Product>` 
- **Spring Boot:** H2 Database with JPA ORM

### 2. Authentication
- **Motoko:** Principal-based with `{caller}` implicit parameter
- **Spring Boot:** UserId string (prepared for JWT token-based auth)

### 3. Time Representation
- **Motoko:** Nanoseconds (Int)
- **Spring Boot:** LocalDateTime for entities, milliseconds for UserProfile

### 4. Blob Storage
- **Motoko:** `Storage.ExternalBlob` via Caffeine
- **Spring Boot:** String URLs stored in `List<String>`

### 5. API Paradigm
- **Motoko:** Async actor calls with implicit serialization
- **Spring Boot:** RESTful HTTP endpoints with JSON serialization

## Configuration Files

### Spring Boot Configuration
```properties
# src/main/resources/application.properties
server.port=8080
spring.datasource.url=jdbc:h2:mem:omnicommerce
spring.jpa.hibernate.ddl-auto=create-drop
spring.h2.console.enabled=true
```

### Database Schema (Auto-generated)

**Products Table:**
```sql
CREATE TABLE products (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  sku VARCHAR(255) NOT NULL UNIQUE,
  price DOUBLE NOT NULL,
  description TEXT,
  category VARCHAR(100) NOT NULL,
  stock INT NOT NULL,
  status VARCHAR(50) NOT NULL,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL
);
```

**Templates Table:**
```sql
CREATE TABLE platform_export_templates (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL
);
```

**User Profiles Table:**
```sql
CREATE TABLE user_profiles (
  user_id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at BIGINT NOT NULL,
  updated_at BIGINT NOT NULL
);
```

## Project Structure

```
backend/
├── src/main/java/com/omnicommerce/
│   ├── controller/
│   │   ├── ProductController.java      # REST endpoints for products
│   │   ├── TemplateController.java     # REST endpoints for templates
│   │   └── UserProfileController.java  # REST endpoints for user profiles
│   ├── service/
│   │   ├── ProductService.java         # Business logic for products
│   │   ├── TemplateService.java        # Business logic for templates
│   │   └── UserProfileService.java     # Business logic for user profiles
│   ├── repository/
│   │   ├── ProductRepository.java      # JPA repository for products
│   │   ├── PlatformExportTemplateRepository.java
│   │   └── UserProfileRepository.java
│   ├── entity/
│   │   ├── Product.java
│   │   ├── PlatformExportTemplate.java
│   │   ├── UserProfile.java
│   │   ├── FieldMapping.java
│   │   └── DashboardStats.java
│   ├── config/
│   │   └── CorsConfig.java             # CORS configuration
│   ├── exception/
│   │   ├── GlobalExceptionHandler.java # Global error handling
│   │   ├── ErrorResponse.java
│   │   └── ResourceNotFoundException.java
│   └── OmnicommerceBackendApplication.java
└── src/main/resources/
    └── application.properties           # Configuration
```

## Migration Checklist

- ✅ All Motoko types converted to JPA entities
- ✅ All public query functions converted to GET endpoints
- ✅ All shared functions converted to POST/PUT/DELETE endpoints
- ✅ Database persistence with H2 (can switch to PostgreSQL)
- ✅ Exception handling with custom exceptions
- ✅ CORS configuration for frontend
- ✅ Docker support
- ✅ Comprehensive documentation
- ⏳ JWT Authentication (planned)
- ⏳ Input validation decorators (planned)
- ⏳ Swagger/OpenAPI docs (planned)

## Next Steps

1. **Database Migration:**
   - Replace H2 with PostgreSQL for production
   - Update `pom.xml` and `application.properties`

2. **Authentication:**
   - Add Spring Security
   - Implement JWT token validation
   - Add role-based access control

3. **Validation:**
   - Add `@Valid` annotations
   - Create custom validators
   - Use `@ControllerAdvice` for validation errors

4. **Documentation:**
   - Add Swagger/OpenAPI
   - Generate API documentation automatically

5. **Testing:**
   - Add unit tests with JUnit 5
   - Add integration tests
   - Add E2E tests

6. **Deployment:**
   - Docker containerization (already in place)
   - CI/CD pipeline
   - Production database setup

## Compatibility Notes

- **Port:** Spring Boot runs on 8080 by default (can be changed)
- **Database:** H2 in-memory (auto-reset on restart) - use PostgreSQL for persistence
- **Frontend:** CORS configured for localhost:3000, 5173, 8000
- **Authentication:** Ready for token-based auth integration

## Performance Considerations

- **Query Performance:** Indexed Database fields (id, category, status, sku)
- **Filtering:** Efficient JPA queries with custom @Query
- **Caching:** Ready to integrate Redis for caching
- **Pagination:** Can be added to list endpoints

---

**Conversion Date:** March 25, 2026
**Source:** Motoko actor `src/backend/main.mo`
**Target:** Spring Boot REST API
**Java Version:** 17+
**Spring Boot Version:** 3.4.4
