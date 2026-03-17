import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    id: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type = 'text', label, error, id, ...props }, ref) => {
        return (
            <div className={className}>
                <label
                    htmlFor={id}
                    className="block text-sm font-medium text-slate-300 mb-1.5"
                >
                    {label}
                </label>
                <input
                    id={id}
                    type={type}
                    ref={ref}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${id}-error` : undefined}
                    className={`block w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-slate-500
                        bg-white/5 border backdrop-blur-sm
                        transition-all duration-200 outline-none
                        ${error
                            ? 'border-red-500/50 focus:border-red-400 focus:ring-2 focus:ring-red-500/20'
                            : 'border-white/10 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 hover:border-white/20'
                        }`}
                    {...props}
                />
                {error && (
                    <p
                        className="mt-1.5 text-xs text-red-400 flex items-center gap-1"
                        id={`${id}-error`}
                        role="alert"
                    >
                        <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                        </svg>
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';
