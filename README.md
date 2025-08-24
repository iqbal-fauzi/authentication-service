
# authentication-service

A simple **authentication service** built with **NestJS** and **JWT**.  
It provides user **registration**, **login**, and **profile retrieval** using in-memory storage and secure password hashing with Argon2.

---

## 🚀 Features
- User **registration** with hashed passwords  
- User **login** with JWT token generation  
- Protected **/profile** route with JWT authentication  
- Lightweight in-memory user store (replaceable with DB)  
- Proper HTTP error handling and status codes  
- Written in **TypeScript** with **NestJS best practices**

---

## ⚙️ Tech Stack
- [NestJS](https://nestjs.com/) (backend framework)  
- [Passport + JWT](http://www.passportjs.org/) (authentication)  
- [Argon2](https://github.com/ranisalt/node-argon2) (password hashing)  
- [Class-validator](https://github.com/typestack/class-validator) (DTO validation)  
- TypeScript  

---

## 📂 Project Structure
```
.
├── main.ts                 # Entry point
├── app.module.ts           # Root module
├── interface.ts            # Shared interfaces
├── auth/
│   ├── auth.controller.ts  # Login, Register, Profile endpoints
│   ├── auth.service.ts     # Auth business logic
│   ├── guard/
│   │   └── jwt.guard.ts    # JWT authentication guard
│   ├── strategy/
│   │   └── jwt.strategy.ts # JWT validation strategy
│   ├── schema/
│   │   └── user.schema.ts  # In-memory user storage
│   └── user.dto.ts         # Login & Register DTOs
└── package.json
```

---

## ⚡ Usage

### 1. Install dependencies
```bash
npm install
```

### 2. Run the service
```bash
npm run start:dev
```

Server will start on:  
👉 `http://localhost:3000`

---

## 📡 API Endpoints

### Register
```http
POST /register
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "123456"
}
```

✅ **Response**
```json
{
  "statusCode": 201,
  "message": "User registered successfully"
}
```

---

### Login
```http
POST /login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "123456"
}
```

✅ **Response**
```json
{
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJI..."
  }
}
```

---

### Profile (protected)
```http
GET /profile
Authorization: Bearer <token>
```

✅ **Response**
```json
{
  "statusCode": 200,
  "message": "User found",
  "data": {
    "id": 1,
    "email": "john@example.com"
  }
}
```

❌ Invalid / expired token → HTTP 401 Unauthorized  

---

## 🛠️ Development Notes
- Default JWT secret: `"test123"` (change in `app.module.ts`)  
- Token expires in **1 hour**  
- Current user storage is **in-memory array** (`user.schema.ts`)  
  → Replace with a real DB (e.g., PostgreSQL, MongoDB) for production use  
- Passwords are **hashed** using Argon2  

---

## 📜 License
All rights reserved.  
This project is for demonstration purposes only.
