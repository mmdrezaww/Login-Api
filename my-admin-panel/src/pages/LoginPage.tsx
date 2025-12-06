// src/pages/LoginPage.tsx

import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import {LoginForm} from "../components/auth/LoginForm";
import {login} from "../api/auth";

export const LoginPage: React.FC = () => {
    const [error, setError] = useState<string | undefined>();
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (username: string, password: string) => {
        try {
            setError(undefined);
            setIsLoading(true);
            const res = await login(username, password);
            const token = res.data;

            if (!token) {
                throw new Error("Token not found");
            }

            localStorage.setItem("authToken", token);
            navigate("/admin/user");
        } catch (err: any) {
            console.error("LOGIN ERROR:", err);
            setError(err?.message || "Login failed");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <LoginForm onSubmit={handleLogin} isLoading={isLoading} error={error}/>
    );
};
