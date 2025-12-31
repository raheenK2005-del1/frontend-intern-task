# Frontend Developer Intern Assignment

## 📌 Project Overview
This project is a full-stack scalable web application built as part of the Frontend Developer Intern assignment. The application implements secure user authentication and a protected dashboard with CRUD functionality.

Users can register, log in, and manage their tasks. All data is securely stored and persisted using a backend API and database.

---

## 🛠️ Tech Stack

### Frontend
- React.js (Vite)
- Tailwind CSS
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Security
- JWT (JSON Web Token) authentication
- Password hashing using bcrypt
- Protected API routes

---

## ✨ Features Implemented

### Authentication
- User registration
- User login
- JWT-based authentication
- Protected dashboard routes
- Logout functionality

### Dashboard
- Add new tasks
- Edit existing tasks
- Delete tasks
- Search/filter tasks
- User-specific data isolation
- Persistent data across sessions

### Backend APIs
- Register user
- Login user
- Create task
- Fetch user tasks
- Update task
- Delete task

---

## 🚀 Getting Started

### Prerequisites
- Node.js
- MongoDB (local or Atlas)

---

### Backend Setup
```bash
cd backend
npm install
npm run dev



## 🚀 Scalability & Production Readiness

This project is designed with scalability and maintainability in mind. Below are the steps that would be taken to scale it for a production environment.

### Frontend Scaling
- The frontend is built using React with a modular component structure, making it easy to extend features.
- API calls are centralized using a reusable API utility, allowing easy changes to base URLs and headers.
- Token-based authentication ensures secure access to protected routes.
- Lazy loading and code splitting can be implemented to improve performance for large applications.
- The frontend can be deployed using platforms like Vercel or Netlify with CDN support for faster global delivery.

### Backend Scaling
- The backend follows a layered architecture (routes, controllers, models, middleware) which supports easy feature expansion.
- JWT-based authentication enables stateless session handling, making horizontal scaling possible.
- MongoDB can be scaled using replica sets and indexing for high-performance queries.
- API endpoints are separated by responsibility, making it easy to add microservices in the future.
- Environment variables are used for sensitive configurations, improving security and deployment flexibility.

### Integration & Security
- Frontend and backend communicate through REST APIs using secure JWT tokens.
- Passwords are hashed using bcrypt to prevent security breaches.
- Authorization middleware protects sensitive routes.
- CORS is configured to allow controlled cross-origin requests.

### Future Improvements
- Role-based access control (Admin/User)
- Refresh tokens for improved session management
- API rate limiting to prevent abuse
- Centralized logging and monitoring
- CI/CD pipelines for automated deployment

This architecture ensures that the application can handle increased traffic, new features, and real-world production requirements efficiently.
