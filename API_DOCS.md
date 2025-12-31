Frontend Developer Intern Assignment Submission
# 📘 API Documentation

Base URL:
http://localhost:5000

All protected routes require a JWT token passed via the Authorization header.

---

## 🔐 Authentication APIs

### 1️⃣ Register User

Endpoint
POST /api/auth/register

Headers
Content-Type: application/json

Request Body
{
  "name": "Raheen Khan",
  "email": "raheen@test.com",
  "password": "123456"
}

Success Response (201 Created)
{
  "message": "User registered successfully"
}

---

### 2️⃣ Login User

Endpoint
POST /api/auth/login

Headers
Content-Type: application/json

Request Body
{
  "email": "raheen@test.com",
  "password": "123456"
}

Success Response (200 OK)
{
  "message": "Login successful",
  "token": "<JWT_TOKEN>",
  "user": {
    "id": "6954e1923d4e6056f6343dae",
    "name": "Raheen Khan",
    "email": "raheen@test.com"
  }
}

---

## 📋 Task APIs (Protected)

All task routes require Authorization header

Header Format
Authorization: Bearer <JWT_TOKEN>

---

### 3️⃣ Create Task

Endpoint
POST /api/tasks

Headers
Content-Type: application/json
Authorization: Bearer <JWT_TOKEN>

Request Body
{
  "title": "Learn Backend APIs"
}

Success Response (201 Created)
{
  "_id": "6954eab93d4e6056f6343db1",
  "user": "6954e1923d4e6056f6343dae",
  "title": "Learn Backend APIs",
  "completed": false,
  "createdAt": "2025-12-31T09:19:53.909Z",
  "updatedAt": "2025-12-31T09:19:53.909Z",
  "__v": 0
}

---

### 4️⃣ Get All Tasks

Endpoint
GET /api/tasks

Headers
Authorization: Bearer <JWT_TOKEN>

Success Response (200 OK)
[
  {
    "_id": "6954eab93d4e6056f6343db1",
    "user": "6954e1923d4e6056f6343dae",
    "title": "Learn Backend APIs",
    "completed": false,
    "createdAt": "2025-12-31T09:19:53.909Z",
    "updatedAt": "2025-12-31T09:19:53.909Z",
    "__v": 0
  }
]

---

### 5️⃣ Update Task

Endpoint
PUT /api/tasks/:id

Headers
Content-Type: application/json
Authorization: Bearer <JWT_TOKEN>

Request Body
{
  "title": "Learn JWT & Task APIs",
  "completed": true
}

Success Response (200 OK)
{
  "_id": "6954eab93d4e6056f6343db1",
  "user": "6954e1923d4e6056f6343dae",
  "title": "Learn JWT & Task APIs",
  "completed": true,
  "createdAt": "2025-12-31T09:19:53.909Z",
  "updatedAt": "2025-12-31T09:29:11.092Z",
  "__v": 0
}

---

### 6️⃣ Delete Task

Endpoint
DELETE /api/tasks/:id

Headers
Authorization: Bearer <JWT_TOKEN>

Success Response (200 OK)
{
  "message": "Task deleted"
}

---

## 🔐 Security Notes

- Passwords are hashed using bcrypt
- JWT authentication middleware implemented
- All task routes are protected and user-specific

---

## 🧪 API Testing

- APIs tested using Postman
- Authorization handled using Bearer token
