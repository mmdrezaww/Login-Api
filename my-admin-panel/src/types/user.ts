// src/types/user.ts

export type Role = {
    id: string;
    en: string;
    fa: string;
};

export type CreatedAt = {
    sh_data?: string;
    en_data?: string;
    [key: string]: unknown;
};

export type User = {
    id: string;
    first_name: string;
    last_name: string;
    phone: string;
    email: string;
    role: Role | string;
    created_at: CreatedAt | string;
};

export type LoginResponse = {
    success: boolean;
    message: string;
    data: string; // token
};

export type UsersResponse = {
    success: boolean;
    message: string;
    data: {
        stats: {
            all: number;
            active: number;
            ["de-active"]: number;
            administrator: number;
            customer: number;
            [key: string]: unknown;
        };
        users: {
            current_page: number;
            last_page?: number;
            total?: number;
            per_page?: number;
            data: User[];
            [key: string]: unknown;
        };
    };
};
