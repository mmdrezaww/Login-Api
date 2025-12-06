// src/api/client.ts

const BASE_URL = "http://192.168.1.2:8000";

export async function apiFetch<T>(
    path: string,
    options: RequestInit = {}
): Promise<T> {
    const token = localStorage.getItem("authToken");

    const res = await fetch(`${BASE_URL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...(options.headers || {}),
        },
    });

    const data = await res.json();

    if (!res.ok || (data && data.success === false)) {
        throw new Error(data?.message || "API Error");
    }

    return data as T;
}
