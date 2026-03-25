@echo off
REM Quick Start Script for OmniCommerce Spring Boot Backend
REM This script will build and run the backend application

setlocal enabledelayedexpansion

echo.
echo ========================================
echo OmniCommerce Spring Boot Backend
echo ========================================
echo.

REM Check if Maven is installed
where mvn >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Maven is not installed or not in PATH
    echo.
    echo Please install Maven from: https://maven.apache.org/download.cgi
    echo Or add Maven to your system PATH
    echo.
    pause
    exit /b 1
)

echo [INFO] Maven found. Starting build process...
echo.

REM Build the project
echo [STEP 1] Compiling the project...
call mvn clean compile
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Build failed. Please check the error messages above.
    pause
    exit /b 1
)

echo.
echo [STEP 2] Running tests...
call mvn test
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] Tests failed. Continuing with application startup...
)

echo.
echo [STEP 3] Packaging the application...
call mvn package -DskipTests
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Packaging failed.
    pause
    exit /b 1
)

echo.
echo ========================================
echo Build Successful!
echo ========================================
echo.
echo Starting application on port 8080...
echo.
echo API Documentation: http://localhost:8080/
echo H2 Console: http://localhost:8080/h2-console
echo.
echo Press Ctrl+C to stop the application
echo.

java -jar target/backend-0.0.1-SNAPSHOT.jar

pause
