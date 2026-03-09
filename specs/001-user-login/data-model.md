# Data Model: User Login

**Feature**: 001-user-login
**Date**: 2026-03-09

## Entities

### `UserCredentials`
Represents the structural data submitted by the user during the login attempt.

**Fields**:
- `email` (string): Sourced from email input. Must be a valid email format. Required.
- `password` (string): Sourced from password input. Minimum 8 characters. Required.

**Validation Rules (Zod Schema)**:
```typescript
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email format"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type UserCredentials = z.infer<typeof loginSchema>;
```

### `AuthResponse`
Represents the payload returned by the server upon a successful login.

**Fields**:
- `token` (string): The persistent session identifier/JWT.
- `user` (object): Basic information about the authenticated user.
  - `id` (string)
  - `email` (string)

### `SessionState`
Represents the client-side authentication state.

**Fields**:
- `isAuthenticated` (boolean): True if a valid token exists.
- `token` (string | null): The current session token.
- `user` (AuthResponse['user'] | null): The currently logged in user details.
