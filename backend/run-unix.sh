#!/bin/bash
# Quick Start Script for OmniCommerce Spring Boot Backend (Unix/Linux/macOS)

echo ""
echo "========================================"
echo "OmniCommerce Spring Boot Backend"
echo "========================================"
echo ""

# Check if Maven is installed
if ! command -v mvn &> /dev/null; then
    echo "[ERROR] Maven is not installed or not in PATH"
    echo ""
    echo "Please install Maven from: https://maven.apache.org/download.cgi"
    echo ""
    exit 1
fi

echo "[INFO] Maven found. Starting build process..."
echo ""

# Build the project
echo "[STEP 1] Compiling the project..."
mvn clean compile
if [ $? -ne 0 ]; then
    echo "[ERROR] Build failed. Please check the error messages above."
    exit 1
fi

echo ""
echo "[STEP 2] Running tests..."
mvn test
if [ $? -ne 0 ]; then
    echo "[WARNING] Tests failed. Continuing with application startup..."
fi

echo ""
echo "[STEP 3] Packaging the application..."
mvn package -DskipTests
if [ $? -ne 0 ]; then
    echo "[ERROR] Packaging failed."
    exit 1
fi

echo ""
echo "========================================"
echo "Build Successful!"
echo "========================================"
echo ""
echo "Starting application on port 8080..."
echo ""
echo "API Documentation: http://localhost:8080/"
echo "H2 Console: http://localhost:8080/h2-console"
echo ""
echo "Press Ctrl+C to stop the application"
echo ""

java -jar target/backend-0.0.1-SNAPSHOT.jar
