# 🎓 EduFlow - Unified Education Data Management Platform

[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2.3-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Persisted-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Java](https://img.shields.io/badge/JDK-17-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)](https://www.oracle.com/java/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

**EduFlow** is a modern full-stack enterprise education data management platform designed for student application processing and administrative operations. Built with a robust **Spring Boot 3 REST API** backend, **MongoDB** NoSQL persistence, and a **React 18 Glassmorphism UI**, it provides seamless application workflows, real-time status tracking, and administrative controls.

---

## 🌟 Key Features

### 💻 Frontend (React.js + Glassmorphism UI)
- 💎 **Ultra-Modern Glassmorphism UI**: Dynamic background gradient canvas, frosted glass container styling (`backdrop-filter`), glowing cards, and smooth micro-animations.
- 🔐 **Authentication Flow**: User registration, login with JWT token state persistence, and one-click Admin demo auto-fill.
- 📝 **Student Application Portal**: Clean multi-field application submission form for scholarships and course requests.
- 🔍 **Live Status Checker**: Instant student application lookup widget on the home page using Student ID or Record ID.
- 🛡️ **Admin Dashboard**: Comprehensive management hub with live metric summary counters (Total, Pending, Approved, Rejected), status filters, real-time search, status toggles (Approve/Reject), and delete modal dialog.

### ⚙️ Backend (Spring Boot + MongoDB)
- 🚀 **RESTful API Services**: Context path `/api` exposing structured CRUD endpoints for authentication and student applications.
- 🔑 **Secure Authentication**: BCrypt password hashing & JWT (JSON Web Token) generation with claim validation.
- 🗄️ **MongoDB Persistence**: Spring Data Mongo mapping for `User` and `Application` documents with automatic timestamps.
- 🌐 **CORS Configured**: Fully enabled Cross-Origin Resource Sharing for seamless frontend integration (`http://localhost:3000`).

---

## 🏗️ System Architecture

```mermaid
graph TD
    Client[React 18 Glassmorphism Web App] -->|HTTP REST / JSON| Gateway[Spring Boot 3 REST Controller /api]
    
    subgraph Spring Boot Backend
        Gateway --> AuthCtrl[AuthController /auth]
        Gateway --> AppCtrl[ApplicationController /applications]
        
        AuthCtrl --> AuthService[AuthService]
        AppCtrl --> AppService[ApplicationService]
        
        AuthService --> JwtUtil[JwtUtil & BCrypt Encoder]
        AuthService --> UserRepo[UserRepository]
        AppService --> AppRepo[ApplicationRepository]
    end
    
    subgraph Database Layer
        UserRepo -->|Mongo Driver| Mongo[(MongoDB Engine stdapp)]
        AppRepo -->|Mongo Driver| Mongo
    end
```

---

## 🛠️ Technology Stack

| Component | Technologies Used |
| :--- | :--- |
| **Frontend UI** | React 18, React Router v6, Axios, Lucide React Icons, Custom Vanilla Glassmorphism CSS |
| **Backend API** | Java 17, Spring Boot 3.2.3, Spring Web, Spring Security, JJWT 0.11.5, Lombok |
| **Database** | MongoDB NoSQL Database (`stdapp` database) |
| **Build Tools** | Maven 3.9+, npm 10+ / Node.js 22 |

---

## 📝 API Endpoint Documentation

Base API URL: `http://localhost:8081/api`

### 1. Authentication Endpoints

#### 🔑 Register User (`POST /auth/signup`)
```json
// Request Body
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### 🔓 Login User (`POST /auth/login`)
```json
// Request Body
{
  "email": "john@example.com",
  "password": "password123"
}

// Response (200 OK)
{
  "status": "LOGIN_SUCCESS",
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "name": "John Doe",
  "email": "john@example.com"
}
```

---

### 2. Application Management Endpoints

#### 📋 Get All Applications (`GET /applications`)
- **Response**: Array of all student application records sorted by `createdAt` descending.

#### ➕ Create Application (`POST /applications`)
```json
// Request Body
{
  "fullName": "Jane Doe",
  "studentId": "STU001",
  "course": "Computer Science",
  "dob": "2001-05-20",
  "phone": "9876543210",
  "reason": "Scholarship Request"
}

// Response (201 Created)
{
  "id": "6a945eb2f09f211880e186db",
  "fullName": "Jane Doe",
  "studentId": "STU001",
  "course": "Computer Science",
  "dob": "2001-05-20",
  "phone": "9876543210",
  "reason": "Scholarship Request",
  "status": "PENDING",
  "createdAt": "2026-08-30T16:47:46.055Z",
  "updatedAt": "2026-08-30T16:47:46.055Z"
}
```

#### ⚡ Update Status (`PATCH /applications/:id?status=APPROVED`)
- **Query Params**: `status` (`PENDING` | `APPROVED` | `REJECTED`)
- **Response**: Updated Application document with updated status and `updatedAt` timestamp.

#### 🗑️ Delete Application (`DELETE /applications/:id`)
- **Response**: `{ "message": "Application deleted successfully!" }`

---

## 🗄️ Database Schemas (MongoDB)

### `users` Collection
```json
{
  "_id": { "$oid": "66d21a8f90e1..." },
  "name": "John Doe",
  "email": "john@example.com",
  "password": "$2a$10$e73e8a25..." // Hashed with BCrypt
}
```

### `applications` Collection
```json
{
  "_id": { "$oid": "6a945eb2f09f211880e186db" },
  "fullName": "Jane Doe",
  "studentId": "STU001",
  "course": "Computer Science",
  "dob": "2001-05-20",
  "phone": "9876543210",
  "reason": "Scholarship Request",
  "status": "PENDING",
  "createdAt": { "$date": "2026-08-30T16:47:46.055Z" },
  "updatedAt": { "$date": "2026-08-30T16:47:46.055Z" }
}
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Java**: JDK 17+
- **Node.js**: v18+ & npm
- **MongoDB**: Running locally on port 27017 (`mongodb://localhost:27017/stdapp`)

---

### 1. Run Backend (Spring Boot)
```bash
cd backend
mvn spring-boot:run
```
> The API server will start on **`http://localhost:8081/api`**.

### 2. Run Frontend (React)
```bash
cd frontend
npm install
npm start
```
> The React Web Portal will launch on **`http://localhost:3000`**.

---

## 🔑 Demo Access Credentials

| Role | Email | Password | Access Rights |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@gmail.com` | `admin` | Full admin dashboard, status changes & deletion |
| **Student User** | *(Register via Signup)* | *(Custom)* | Submit applications & check live status |

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).
