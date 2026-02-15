# Civic Watch Backend (CCTS)

This is the Spring Boot backend service for the Civic Watch application.

## Prerequisites
- Java 17 or higher
- Maven
- MySQL Server running on localhost:3306

## Configuration
Database credentials are configured in `src/main/resources/application.properties`:
- Username: `root`
- Password: `Dhruv@07`
- Database: `ccts_db` (Please ensure this database exists in your MySQL)

## Running the Application
From this directory, run:
```bash
mvn spring-boot:run
```

## Testing with Postman

### 1. Test Connection
- **URL**: `http://localhost:8080/api/test`
- **Method**: GET
- **Response**:
  ```json
  {
      "status": "success",
      "message": "Backend is connected and running!"
  }
  ```

### 2. Login
- **URL**: `http://localhost:8080/api/auth/login`
- **Method**: POST
- **Body** (JSON):
  ```json
  {
      "email": "test@example.com",
      "password": "password123"
  }
  ```
