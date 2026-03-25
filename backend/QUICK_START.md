# OmniCommerce Spring Boot Backend - Quick Start Guide

## Prerequisites

### 1. Java 17+ Installation

**Windows:**
```powershell
# Using Chocolatey
choco install openjdk17

# Or download from https://adoptium.net/
```

**macOS:**
```bash
# Using Homebrew
brew install openjdk@17
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install openjdk-17-jdk
```

### 2. Maven Installation

**Windows (using Chocolatey):**
```powershell
choco install maven
```

**macOS:**
```bash
brew install maven
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install maven
```

**Or download manually:**
- Download from: https://maven.apache.org/download.cgi
- Extract and add `<maven-dir>/bin` to your PATH

### 3. Verify Installation

```bash
java -version
mvn -version
```

## Running the Application

### Option 1: Using the Provided Scripts (Recommended for First-Time Users)

**Windows:**
```bash
cd backend
run-windows.bat
```

**macOS/Linux:**
```bash
cd backend
chmod +x run-unix.sh
./run-unix.sh
```

### Option 2: Using Maven Directly

```bash
cd backend

# Build and run in one command
mvn spring-boot:run

# Or build first, then run the JAR
mvn clean package
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

### Option 3: Using Your IDE (IntelliJ IDEA/Eclipse)

1. Open the `backend` folder as a Maven project
2. Right-click on `pom.xml` → "Run as Maven build"
3. Or run the `OmnicommerceBackendApplication` class directly

## Data Initialization

The application automatically loads mock data on first startup:

- **15 Sample Products** across different categories (Electronics, Clothing, Home & Kitchen, Sports, Beauty, Books)
- **3 Export Templates** for Amazon, Flipkart, and Custom platforms
- **Database Check** - Data is only loaded if the database is empty (preserves your data on restarts)

You can see initialization messages in the console logs:
```
Initialized 15 products in the database
Initialized 3 templates in the database
```

## Accessing the Application

Once running, access these URLs:

- **API Base URL:** http://localhost:8080
- **Swagger UI (API Documentation):** http://localhost:8080/swagger-ui.html
- **H2 Database Console:** http://localhost:8080/h2-console
- **API Documentation:** See `API_DOCUMENTATION.md`

## H2 Console Access

1. Go to: http://localhost:8080/h2-console
2. Connection settings:
   - **Driver Class:** `org.h2.Driver`
   - **JDBC URL:** `jdbc:h2:mem:omnicommerce`
   - **User Name:** `sa`
   - **Password:** (leave empty)

## Testing the API

### Using cURL

```bash
# Get all products
curl http://localhost:8080/api/products

# Create a product
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sample Product",
    "sku": "SAMPLE001",
    "price": 49.99,
    "description": "A sample product",
    "category": "General",
    "stock": 100,
    "status": "active"
  }'

# Get dashboard stats
curl http://localhost:8080/api/products/stats/dashboard
```

### Using Postman

1. Import the API endpoints from `API_DOCUMENTATION.md`
2. Set the base URL to `http://localhost:8080`
3. Create requests for each endpoint

### Using VS Code REST Client Extension

Create a file named `test.rest` and add:

```http
### Get all products
GET http://localhost:8080/api/products

### Create a product
POST http://localhost:8080/api/products
Content-Type: application/json

{
  "name": "Test Product",
  "sku": "TEST001",
  "price": 29.99,
  "description": "Test product description",
  "category": "Test",
  "stock": 50,
  "status": "active"
}

### Get dashboard stats
GET http://localhost:8080/api/products/stats/dashboard
```

## Troubleshooting

### Maven Command Not Found

1. Verify Maven is installed: `mvn -version`
2. Add Maven to PATH:
   - **Windows:** Add `<maven-dir>\bin` to System Environment Variables
   - **macOS/Linux:** Edit `~/.bash_profile` or `~/.zshrc` and add: `export PATH=$PATH:/path/to/maven/bin`
3. Restart your terminal

### Port 8080 Already in Use

If port 8080 is in use, change it in `src/main/resources/application.properties`:
```properties
server.port=8090
```

### Build Fails with Java Version Error

Ensure you have Java 17 or higher:
```bash
java -version
```

If not, install Java 17+:
- Download from: https://adoptium.net/ or https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html

### H2 Console Not Accessible

Ensure `spring.h2.console.enabled=true` is set in `application.properties`

## Key Files and Directories

```
backend/
├── pom.xml                         # Maven configuration
├── src/
│   ├── main/
│   │   ├── java/com/omnicommerce/
│   │   │   ├── controller/         # REST controllers
│   │   │   ├── service/            # Business logic
│   │   │   ├── repository/         # Data access
│   │   │   ├── entity/             # JPA entities
│   │   │   └── OmnicommerceBackendApplication.java  # Main class
│   │   └── resources/
│   │       └── application.properties  # Configuration
│   └── test/                       # Unit tests
├── API_DOCUMENTATION.md            # Detailed API documentation
├── QUICK_START.md                  # This file
├── run-windows.bat                 # Windows startup script
└── run-unix.sh                     # Unix/macOS startup script
```

## Summary of Motoko to Spring Boot Conversion

| Aspect | Motoko | Spring Boot |
|--------|--------|------------|
| **Actors** | Canister actor | REST Controllers |
| **Storage** | Memory-resident Map | H2 Database + JPA |
| **Principal Auth** | Built-in Principal | UserId string (prepare for JWT) |
| **Time** | Nanoseconds | LocalDateTime/milliseconds |
| **Deployment** | IC deployer | Java JAR + JVM |
| **API Model** | Async calls | HTTP REST |

## Next Steps

1. Connect to a persistent database (PostgreSQL):
   ```xml
   <!-- Update pom.xml and application.properties -->
   ```

2. Add JWT authentication:
   ```java
   // Add spring-boot-starter-security dependency
   // Create SecurityConfig class
   ```

3. Add Swagger/OpenAPI documentation:
   ```xml
   <!-- Add springdoc-openapi dependency -->
   <!-- Access at http://localhost:8080/swagger-ui.html -->
   ```

4. Enable request validation:
   ```java
   // Add @Valid annotations to controllers
   // Create custom exception handling
   ```

5. Deploy to production:
   - Docker containerization
   - Cloud platforms (AWS, Azure, Heroku, Railway)
   - Traditional servers

## Support

For issues and questions:
1. Check the API_DOCUMENTATION.md file
2. Review Spring Boot documentation: https://spring.io/projects/spring-boot
3. Check logs in the console for error messages
