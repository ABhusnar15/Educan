# Student Portal Frontend (STDAPP)

React.js frontend for the Unified Education Data Management Platform featuring a modern glassmorphic user interface.

## 🚀 Features
- **Responsive Glassmorphism UI**: Backdrop blur panels, glowing accents, gradient meshes, smooth micro-animations.
- **User Authentication**: Login & Signup pages with JWT token persistence and admin autofill.
- **Application Portal**: Student application form (`fullName`, `studentId`, `course`, `dob`, `phone`, `reason`).
- **Admin Dashboard**: View all applications, metric cards, status filters (`PENDING`, `APPROVED`, `REJECTED`), live search, status updates, and delete dialog.
- **Real-time Status Checker**: Search application status on the home page by Student ID.

## 📦 Installation & Setup

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```
   The frontend will run on `http://localhost:3000`.

## 🔑 Login Credentials
- **Admin**:
  - Email: `admin@gmail.com`
  - Password: `admin`
- **Student**: Register a new account via the Signup page.

## 🌐 API Configuration
The API client is located in `src/api.js` and targets:
```javascript
const API = axios.create({
  baseURL: "http://localhost:8080/api",
});
```
