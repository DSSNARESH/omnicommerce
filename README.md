
# OmniCommerce - Spring Boot + React + H2

A full-stack inventory management app using:
- **Spring Boot** REST API
- **React (Vite)** frontend
- **H2 in-memory database**

## Features
- Create, read, update, and delete (CRUD) products
- Search products by name
- Form validation on backend
- Seeded sample data on startup
- H2 console enabled

## Project Structure
- `backend/` - Spring Boot API + H2 database
- `frontend/` - React UI

## Backend setup
bash
cd backend
mvn spring-boot:run


Backend URLs:
- API base: `http://localhost:8080/api/products`
- H2 console: `http://localhost:8080/h2-console`
  - JDBC URL: `jdbc:h2:mem:omnicommerce`
  - Username: `sa`
  - Password: *(blank)*

## Frontend setup
bash
cd frontend
npm install
npm run dev
```

Frontend URL:
- `http://localhost:5173`

## Product JSON format
json
{
  "name": "Laptop Stand",
  "category": "Accessories",
  "price": 34.99,
  "stock": 15,
  "description": "Aluminum adjustable stand"
}

## 

This source code has been exported from [Caffeine](https://caffeine.ai/)

### Coming Soon

We are working on tools to help you build locally and deploy your apps back to caffeine.

