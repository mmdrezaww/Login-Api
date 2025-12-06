// src/api/auth.ts

import { apiFetch } from "./client";
import type { LoginResponse } from "../types/user";

export function login(username: string, password: string) {
    return apiFetch<LoginResponse>("/v2/auth/login-via-password", {
        method: "POST",
        body: JSON.stringify({ username, password }),
    });
}
