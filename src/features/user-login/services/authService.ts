import { apiClient } from '../../../shared/api/axios';
import { tokenStorage } from '../../../shared/api/axios';
import type { UserCredentials, AuthResponse } from '../types';

export const authService = {
    login: async (credentials: UserCredentials): Promise<AuthResponse> => {
        const response = await apiClient.post<AuthResponse>('/auth/login', credentials);

        // Persist the token upon successful login (T017)
        if (response.data.token) {
            tokenStorage.set(response.data.token);
        }

        return response.data;
    },

    logout: (): void => {
        tokenStorage.remove();
    },

    getToken: (): string | null => {
        return tokenStorage.get();
    },

    isAuthenticated: (): boolean => {
        return tokenStorage.get() !== null;
    },
};
