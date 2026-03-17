import { useState } from 'react';
import { authService } from '../services/authService';
import type { UserCredentials, AuthResponse } from '../types';
import { AxiosError } from 'axios';

interface ApiErrorPayload {
    error?: string;
    details?: Array<{ field: string; message: string }>;
}

export const useLogin = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [data, setData] = useState<AuthResponse | null>(null);

    const login = async (credentials: UserCredentials): Promise<AuthResponse | undefined> => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await authService.login(credentials);
            setData(response);
            return response;
        } catch (err: unknown) {
            // Surface explicit API rejection strings to the UI
            if (err instanceof AxiosError) {
                const payload = err.response?.data as ApiErrorPayload | undefined;

                if (err.response?.status === 401) {
                    setError(payload?.error ?? 'Invalid email or password.');
                } else if (err.response?.status === 400 && payload?.details?.length) {
                    // Join server-side validation messages
                    const messages = payload.details.map((d) => d.message).join('. ');
                    setError(messages);
                } else if (payload?.error) {
                    setError(payload.error);
                } else {
                    setError('Login failed. Please try again.');
                }
            } else {
                setError('An unexpected error occurred. Please try again.');
            }
            return undefined;
        } finally {
            setIsLoading(false);
        }
    };

    const clearError = () => setError(null);

    return { login, isLoading, error, data, clearError };
};
