# OmniCommerce Spring Boot Backend

A complete conversion of the Motoko canister backend to Spring Boot REST API.

## Overview

This project provides REST API endpoints for the OmniCommerce e-commerce platform, converted from Internet Computer's Motoko canisters to standard Spring Boot application using:

- **Spring Boot 3.4.4** - Web framework
- **Spring Data JPA** - ORM and database access
- **H2 Database** - In-memory relational database
- **Lombok** - Reduce boilerplate code
- **Java 17+** - Latest LTS Java version

## Quick Start

### Prerequisites
- Java 17 or higher
- Maven 3.6+

### Build & Run

**Windows:**
```bash
cd backend
run-windows.bat
```

**macOS/Linux:**
```bash
cd backend
./run-unix.sh
```

**Using Maven directly:**
```bash
mvn spring-boot:run
```

The application will start on **http://localhost:8080**

### Automatic Data Initialization
The application automatically populates the database with mock data on first startup:
- **15 Sample Products** - Across Electronics, Clothing, Home & Kitchen, Sports, Beauty, and Books categories
- **3 Export Templates** - Pre-configured templates for Amazon, Flipkart, and Custom exports
- **Data Persistence** - Mock data is only loaded if the database is empty

## Documentation

- **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - Complete API endpoint reference with examples
- **[QUICK_START.md](QUICK_START.md)** - Detailed setup and troubleshooting guide

## Project Structure

```
backend/
├── src/main/java/com/omnicommerce/
│   ├── controller/           # REST API endpoints
│   ├── service/              # Business logic layer
│   ├── repository/           # Data access layer (JPA)
│   ├── entity/               # JPA entity models
│   ├── config/               # Spring configuration
│   ├── exception/            # Custom exceptions & handlers
│   └── OmnicommerceBackendApplication.java
├── src/main/resources/
│   └── application.properties
├── pom.xml
└── target/
    └── backend-0.0.1-SNAPSHOT.jar
```

## API Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| POST | `/api/products` | Create a new product |
| GET | `/api/products/{id}` | Get product by ID |
| PUT | `/api/products/{id}` | Update product |
| DELETE | `/api/products/{id}` | Delete product |
| GET | `/api/products/search` | Search/filter products |
| GET | `/api/products/stats/dashboard` | Get dashboard statistics |
| GET | `/api/templates` | Get all templates |
| POST | `/api/templates` | Create a template |
| PUT | `/api/templates/{id}` | Update template |
| DELETE | `/api/templates/{id}` | Delete template |
| GET | `/api/users/profile/{userId}` | Get user profile |
| POST | `/api/users/profile` | Create user profile |
| PUT | `/api/users/profile/{userId}` | Update user profile |
| DELETE | `/api/users/profile/{userId}` | Delete user profile |

## Database

H2 Console: http://localhost:8080/h2-console

**Default credentials:**
- URL: `jdbc:h2:mem:omnicommerce`
- Username: `sa`
- Password: (empty)

## Docker

Build and run with Docker:

```bash
# Build the project first
mvn clean package

# Build Docker image
docker build -t omnicommerce-backend .

# Run container
docker run -p 8080:8080 omnicommerce-backend
```

## Features

✅ **Product Management**
- CRUD operations for products
- Search and filter functionality
- Stock and status tracking

✅ **Template Management**
- Create export templates
- Field mapping configuration
- Multi-platform support

✅ **User Profiles**
- User profile management
- Persistent user data

✅ **Dashboard Statistics**
- Real-time inventory stats
- Stock level monitoring

✅ **Error Handling**
- Global exception handler
- Consistent error responses

✅ **CORS Support**
- Configured for frontend integration
- Development URLs included

## Future Enhancements

- [ ] JWT Authentication
- [ ] PostgreSQL/MySQL database
- [ ] Request validation
- [ ] Swagger/OpenAPI documentation
- [ ] Caching layer
- [ ] Audit logging
- [ ] Multi-tenant support
- [ ] File upload management

## Configuration

Edit `src/main/resources/application.properties` to customize:

```properties
server.port=8080                              # Change API port
spring.jpa.hibernate.ddl-auto=create-drop    # auto | update | validate | none
spring.jpa.show-sql=false                    # Enable SQL logging
spring.h2.console.enabled=true               # Enable H2 console
```

## Testing

### Using cURL
```bash
curl http://localhost:8080/api/products
```

### Using Postman
Import endpoints from API_DOCUMENTATION.md

### Using VS Code REST Client
Create `test.rest` file with requests

## Troubleshooting

See [QUICK_START.md](QUICK_START.md) for detailed troubleshooting steps.

Common issues:
- Port 8080 already in use → Change `server.port` in properties
- Maven not found → Install Maven and add to PATH
- Java version error → Ensure Java 17+ is installed

## License

See LICENSE file in the project root

## Support

For documentation and examples, refer to:
- [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- [QUICK_START.md](QUICK_START.md)
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
