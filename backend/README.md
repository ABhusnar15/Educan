# Unified Education Data Management Platform (Backend)

Spring Boot REST API backend for managing student applications and user authentication with MongoDB database persistence.

## 🚀 Features
- **User Authentication**: Signup and login endpoints with BCrypt password hashing & JWT token generation.
- **Application Management**: Create, read, update status (PENDING, APPROVED, REJECTED), and delete student application records.
- **Admin Controls**: Approve, reject, and manage student applications seamlessly.
- **MongoDB Persistence**: NoSQL database mapping with Spring Data MongoDB.
- **CORS Configuration**: Fully configured for frontend integration on `http://localhost:3000`.

## 📋 Prerequisites
- Java (JDK 17 or higher)
- MongoDB (running locally on port 27017)
- Maven

## 🛠️ Installation & Setup

1. **Configure MongoDB**
   Ensure MongoDB service is running on `mongodb://localhost:27017/stdapp`.

2. **Build the Backend**
   ```bash
   cd backend
   mvn clean install
   ```

3. **Run the Application**
   ```bash
   mvn spring-boot:run
   ```
   The backend REST API will run on `http://localhost:8080/api`.

## 📝 API Endpoints

### Authentication
- `POST /api/auth/signup`
  ```json
  { "name": "John Doe", "email": "john@example.com", "password": "password123" }
  ```
- `POST /api/auth/login`
  ```json
  { "email": "john@example.com", "password": "password123" }
  ```
  **Response**:
  ```json
  { "status": "LOGIN_SUCCESS", "token": "jwt_token_here", "name": "John Doe", "email": "john@example.com" }
  ```

### Applications
- `GET /api/applications` - Retrieve all applications
- `POST /api/applications` - Create a student application
  ```json
  {
    "fullName": "Jane Doe",
    "studentId": "STU001",
    "course": "Engineering",
    "dob": "2000-01-15",
    "phone": "9876543210",
    "reason": "Scholarship application"
  }
  ```
- `PATCH /api/applications/:id?status=APPROVED` - Update application status (`PENDING`, `APPROVED`, `REJECTED`)
- `DELETE /api/applications/:id` - Delete application record

## 🗄️ Database Schema
- **User Collection**: `{ "_id": "ObjectId", "name": "String", "email": "String", "password": "String (hashed)" }`
- **Application Collection**: `{ "_id": "ObjectId", "fullName": "String", "studentId": "String", "course": "String", "dob": "String", "phone": "String", "reason": "String", "status": "PENDING|APPROVED|REJECTED", "createdAt": "Date", "updatedAt": "Date" }`
