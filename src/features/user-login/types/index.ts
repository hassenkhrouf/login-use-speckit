import { z } from "zod";
import { loginSchema } from "../validation/loginSchema";

// Derive the struct credentials type directly from our Zod schema
export type UserCredentials = z.infer<typeof loginSchema>;

export interface AuthResponse {
    token: string;
    user: {
        id: string;
        email: string;
    };
}

export interface SessionState {
    isAuthenticated: boolean;
    token: string | null;
    user: AuthResponse['user'] | null;
}
