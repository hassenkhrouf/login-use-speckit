import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../validation/loginSchema';
import { Input } from '../../../shared/ui/Input';
import { Button } from '../../../shared/ui/Button';
import { PasswordInput } from './PasswordInput';
import { useLogin } from '../hooks/useLogin';
import type { UserCredentials } from '../types';

export const LoginForm: React.FC = () => {
    const { login, isLoading, error: apiError, clearError } = useLogin();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<UserCredentials>({
        resolver: zodResolver(loginSchema),
        mode: 'onTouched',          // Validate on blur (first touch), then re-validate onChange
        reValidateMode: 'onChange',  // Re-validate in real-time after initial blur
        defaultValues: {
            email: '',
            password: '',
        },
    });

    const onSubmit = async (data: UserCredentials) => {
        clearError();
        const result = await login(data);
        if (result) {
            // Successful login — Phase 5 will handle session persistence
            console.log('Login successful:', result.user.email);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto">
            {/* Card container with glassmorphism */}
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8 sm:p-10">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-indigo-500/20 border border-indigo-400/30 mb-4">
                        <svg className="w-7 h-7 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">
                        Welcome back
                    </h2>
                    <p className="mt-1 text-sm text-slate-400">
                        Sign in to your account to continue
                    </p>
                </div>

                {/* API Error Alert */}
                {apiError && (
                    <div
                        className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm animate-[fadeIn_0.2s_ease-out]"
                        role="alert"
                        id="login-error-alert"
                    >
                        <svg className="w-5 h-5 mt-0.5 shrink-0 text-red-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                        </svg>
                        <span>{apiError}</span>
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                    <Input
                        id="email"
                        label="Email address"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        error={errors.email?.message}
                        {...register('email')}
                    />

                    <PasswordInput
                        id="password"
                        label="Password"
                        autoComplete="current-password"
                        placeholder="••••••••"
                        error={errors.password?.message}
                        {...register('password')}
                    />

                    <div className="flex items-center justify-end">
                        <a
                            href="#"
                            className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                        >
                            Forgot password?
                        </a>
                    </div>

                    <Button
                        type="submit"
                        isLoading={isLoading}
                        disabled={isLoading}
                        className="mt-2"
                        id="login-submit-button"
                    >
                        Sign in
                    </Button>
                </form>
            </div>
        </div>
    );
};
