# API Contract: User Login

**Feature**: 001-user-login
**Date**: 2026-03-09

## Endpoints

### `POST /api/auth/login`
Authenticates a user and returns a session token.

**Request Payload (`application/json`)**:
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Success Response (`200 OK`)**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5c...",
  "user": {
    "id": "usr_12345",
    "email": "user@example.com"
  }
}
```

**Error Response (`401 Unauthorized`)**:
```json
{
  "error": "Invalid credentials"
}
```

**Error Response (`400 Bad Request`)** (Validation logic should catch this client-side first):
```json
{
  "error": "Validation failed",
  "details": [
    { "field": "email", "message": "Invalid email format" }
  ]
}
```
