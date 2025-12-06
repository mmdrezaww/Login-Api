// src/api/users.ts

import {apiFetch} from "./client";
import type {UsersResponse} from "../types/user";

export function getUsers(page: number = 1) {
    return apiFetch<UsersResponse>(`/v1/admin/users?page=${page}`, {
        method: "GET",
    });
}
