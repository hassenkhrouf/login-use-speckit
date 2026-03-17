import { useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';
import type { AuthResponse, SessionState } from '../types';

/**
 * useSession — Restores and manages authentication state across page refreshes (T019).
 *
 * On mount, checks localStorage for a persisted token.
 * Provides `setSession` (called after successful login) and `clearSession` (logout).
 */
export const useSession = () => {
    const [session, setSessionState] = useState<SessionState>({
        isAuthenticated: false,
        token: null,
        user: null,
    });
    const [isRestoring, setIsRestoring] = useState(true);

    // On initial mount, check if a token already exists in storage
    useEffect(() => {
        const token = authService.getToken();
        if (token) {
            // We have a token — mark as authenticated.
            // In a production app you'd validate the token with the server here.
            setSessionState({
                isAuthenticated: true,
                token,
                user: null, // User details would come from a /me endpoint
            });
        }
        setIsRestoring(false);
    }, []);

    const setSession = useCallback((response: AuthResponse) => {
        setSessionState({
            isAuthenticated: true,
            token: response.token,
            user: response.user,
        });
    }, []);

    const clearSession = useCallback(() => {
        authService.logout();
        setSessionState({
            isAuthenticated: false,
            token: null,
            user: null,
        });
    }, []);

    return {
        ...session,
        isRestoring,
        setSession,
        clearSession,
    };
};
