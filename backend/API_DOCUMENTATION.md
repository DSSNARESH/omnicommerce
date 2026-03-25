# Spring Boot REST API - OmniCommerce Backend

This is the Spring Boot conversion of the Motoko canister backend. All functionality has been converted to REST API endpoints using Spring Boot with JPA and H2 database.

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- Windows/Linux/macOS

## Building the Project

```bash
cd backend
mvn clean install
```

## Running the Application

### Option 1: Run directly with Maven
```bash
mvn spring-boot:run
```

### Option 2: Run the built JAR
```bash
mvn clean package
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

## API Documentation (Swagger/OpenAPI)

The API includes comprehensive Swagger/OpenAPI documentation that provides an interactive UI for testing and exploring the endpoints.

### Accessing Swagger UI

Once the application is running, you can access the Swagger UI at:
- **Local Development**: http://localhost:8080/swagger-ui.html
- **API Documentation JSON**: http://localhost:8080/api-docs

### Features

- **Interactive API Testing**: Test all endpoints directly from the browser
- **Request/Response Examples**: See sample requests and responses
- **Authentication**: (Future implementation)
- **API Specifications**: Complete OpenAPI 3.0 specification

### Swagger Configuration

The Swagger UI is configured with:
- Organized by tags (Product Management, Template Management, User Profile Management)
- Sorted operations by method (GET, POST, PUT, DELETE)
- Custom API information and contact details
- Multiple server configurations (development and production)

The application will start on `http://localhost:8080`

## API Endpoints

### Product Endpoints

#### 1. Add Product
```
POST /api/products
Content-Type: application/json

{
  "name": "Product Name",
  "sku": "SKU123",
  "price": 99.99,
  "description": "Product description",
  "category": "Electronics",
  "images": ["url1", "url2"],
  "stock": 100,
  "status": "active"
}

Response: 201 Created
{
  "id": "uuid",
  "name": "Product Name",
  "sku": "SKU123",
  "price": 99.99,
  "description": "Product description",
  "category": "Electronics",
  "images": ["url1", "url2"],
  "stock": 100,
  "status": "active",
  "createdAt": "2024-03-25T10:30:00",
  "updatedAt": "2024-03-25T10:30:00"
}
```

#### 2. Get All Products
```
GET /api/products

Response: 200 OK
[
  {
    "id": "uuid",
    "name": "Product Name",
    ...
  }
]
```

#### 3. Get Product by ID
```
GET /api/products/{id}

Response: 200 OK
{
  "id": "uuid",
  "name": "Product Name",
  ...
}
```

#### 4. Update Product
```
PUT /api/products/{id}
Content-Type: application/json

{
  "name": "Updated Name",
  "sku": "SKU123",
  "price": 89.99,
  "description": "Updated description",
  "category": "Electronics",
  "images": ["url1"],
  "stock": 50,
  "status": "active"
}

Response: 204 No Content
```

#### 5. Delete Product
```
DELETE /api/products/{id}

Response: 204 No Content
```

#### 6. Search Products (Filtered)
```
GET /api/products/search?query=keyword&category=Electronics&status=active

Query Parameters:
- query (optional): Search in name, SKU, or description
- category (optional): Filter by category
- status (optional): Filter by status

Response: 200 OK
[
  {
    "id": "uuid",
    "name": "Product Name",
    ...
  }
]
```

#### 7. Get Dashboard Statistics
```
GET /api/products/stats/dashboard

Response: 200 OK
{
  "total": 100,
  "active": 85,
  "lowStock": 12,
  "outOfStock": 3
}
```

### Template Endpoints

#### 1. Add Template
```
POST /api/templates
Content-Type: application/json

{
  "name": "Amazon Export Template",
  "fieldMappings": [
    {
      "systemField": "name",
      "platformField": "title"
    },
    {
      "systemField": "price",
      "platformField": "price"
    }
  ],
  "requiredFields": ["name", "price", "category"]
}

Response: 201 Created
{
  "id": "uuid",
  "name": "Amazon Export Template",
  "fieldMappings": [...],
  "requiredFields": [...],
  "createdAt": "2024-03-25T10:30:00",
  "updatedAt": "2024-03-25T10:30:00"
}
```

#### 2. Get All Templates
```
GET /api/templates

Response: 200 OK
[
  {
    "id": "uuid",
    "name": "Template Name",
    ...
  }
]
```

#### 3. Get Template by ID
```
GET /api/templates/{id}

Response: 200 OK
{
  "id": "uuid",
  "name": "Template Name",
  ...
}
```

#### 4. Update Template
```
PUT /api/templates/{id}
Content-Type: application/json

{
  "name": "Updated Template",
  "fieldMappings": [...],
  "requiredFields": [...]
}

Response: 204 No Content
```

#### 5. Delete Template
```
DELETE /api/templates/{id}

Response: 204 No Content
```

### User Profile Endpoints

#### 1. Get User Profile
```
GET /api/users/profile/{userId}

Response: 200 OK
{
  "userId": "user123",
  "name": "John Doe",
  "createdAt": 1711353000000,
  "updatedAt": 1711353000000
}

Response: 404 Not Found (if user doesn't exist)
```

#### 2. Create/Save User Profile
```
POST /api/users/profile
Content-Type: application/json

{
  "userId": "user123",
  "name": "John Doe"
}

Response: 201 Created
{
  "userId": "user123",
  "name": "John Doe",
  "createdAt": 1711353000000,
  "updatedAt": 1711353000000
}
```

#### 3. Update User Profile
```
PUT /api/users/profile/{userId}
Content-Type: application/json

{
  "name": "Jane Doe"
}

Response: 200 OK
{
  "userId": "user123",
  "name": "Jane Doe",
  "createdAt": 1711353000000,
  "updatedAt": 1711353000000
}
```

#### 4. Delete User Profile
```
DELETE /api/users/profile/{userId}

Response: 204 No Content
```

## Database Access

H2 Console is available at: `http://localhost:8080/h2-console`

Default credentials:
- URL: `jdbc:h2:mem:omnicommerce`
- Username: `sa`
- Password: (leave empty)

## Key Differences from Motoko

| Motoko | Spring Boot |
|--------|------------|
| `shared func addProduct()` | `POST /api/products` |
| `public query func getProduct()` | `GET /api/products/{id}` |
| `shared func updateProduct()` | `PUT /api/products/{id}` |
| `shared func deleteProduct()` | `DELETE /api/products/{id}` |
| Time in nanoseconds | LocalDateTime + milliseconds for UserProfile |
| Map storage | H2 Database with JPA |
| Principal-based auth | UserId string (ready for token-based auth) |

## Configuration

All configuration is in `src/main/resources/application.properties`. Key settings:

- `server.port=8080`: Server port
- `spring.jpa.hibernate.ddl-auto=create-drop`: Auto-create schema on startup (uses create-drop for demo)
- `spring.h2.console.enabled=true`: Enable H2 console

## Error Handling

All endpoints return appropriate HTTP status codes:
- `200 OK`: Successful GET request
- `201 Created`: Successful POST request
- `204 No Content`: Successful PUT/DELETE request
- `400 Bad Request`: Invalid input
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

## Testing with cURL

### Create a Product
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "sku": "LAPTOP001",
    "price": 999.99,
    "description": "High-performance laptop",
    "category": "Electronics",
    "stock": 50,
    "status": "active"
  }'
```

### Get All Products
```bash
curl http://localhost:8080/api/products
```

### Get Dashboard Stats
```bash
curl http://localhost:8080/api/products/stats/dashboard
```

## Next Steps

1. Add authentication and authorization (JWT tokens)
2. Connect to a persistent database (PostgreSQL, MySQL)
3. Add input validation with `@Valid` annotations
4. Implement exception handling with `@ControllerAdvice`
5. Add Swagger/OpenAPI documentation
6. Add caching layer (Redis)
7. Implement auditing and logging
