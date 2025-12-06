// src/components/auth/LoginForm.tsx

import React, { useState } from "react";

type LoginFormProps = {
    onSubmit: (username: string, password: string) => void;
    isLoading?: boolean;
    error?: string;
};

export const LoginForm: React.FC<LoginFormProps> = ({
                                                        onSubmit,
                                                        isLoading = false,
                                                        error,
                                                    }) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(username, password);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 p-4 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-20 left-20 w-96 h-96 bg-purple-600 blur-[120px] opacity-20 rounded-full animate-pulse" />
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-600 blur-[120px] opacity-20 rounded-full animate-pulse" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500 blur-[150px] opacity-10 rounded-full" />

            {/* Login Card */}
            <div className="w-full max-w-md backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl rounded-3xl p-8 relative z-10">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 opacity-20 blur-xl -z-10" />

                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-block p-3 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl mb-4 shadow-lg shadow-purple-500/50">
                        <svg
                            className="w-8 h-8 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                            />
                        </svg>
                    </div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-indigo-200 bg-clip-text text-transparent mb-2">
                        Welcome Back
                    </h1>
                    <p className="text-slate-400 text-sm">
                        Enter your credentials to access your account
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="group">
                        <label className="text-slate-300 text-sm font-medium mb-2 block">
                            Username / Email
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg
                                    className="w-5 h-5 text-slate-400 group-focus-within:text-purple-400 transition-colors"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                    />
                                </svg>
                            </div>
                            <input
                                type="text"
                                value={username}
                                placeholder="mr.abedi1993@gmail.com"
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/5 text-white placeholder-slate-500
                           border border-white/10 focus:border-purple-500/50 focus:bg-white/10 outline-none
                           transition-all duration-300 backdrop-blur-sm shadow-inner"
                                required
                            />
                        </div>
                    </div>

                    <div className="group">
                        <label className="text-slate-300 text-sm font-medium mb-2 block">
                            Password
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg
                                    className="w-5 h-5 text-slate-400 group-focus-within:text-purple-400 transition-colors"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                    />
                                </svg>
                            </div>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/5 text-white placeholder-slate-500
                           border border-white/10 focus:border-purple-500/50 focus:bg-white/10 outline-none
                           transition-all duration-300 backdrop-blur-sm shadow-inner"
                                required
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="flex items-center gap-2 text-red-300 text-sm bg-red-500/10 border border-red-400/30 px-4 py-3 rounded-xl backdrop-blur-sm">
                            <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                    fillRule="evenodd"
                                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            <span>{error}</span>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600
                       text-white font-bold shadow-2xl shadow-purple-900/50
                       hover:shadow-purple-500/50 hover:scale-[1.02] active:scale-[0.98]
                       transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
                       relative overflow-hidden group"
                    >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {isLoading ? "Logging in..." : "Login"}
            </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-indigo-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </button>
                </form>

                <div className="text-center mt-6 pt-4 border-t border-white/5">
                    <p className="text-slate-500 text-xs">
                        © 2025 Your Company. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
};
