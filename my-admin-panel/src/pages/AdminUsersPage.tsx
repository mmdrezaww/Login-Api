// src/pages/AdminUsersPage.tsx

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { User } from "../types/user";
import { getUsers } from "../api/users";
import { UserTable } from "../components/users/UserTable";
import { Pagination } from "../components/users/Pagination";

export const AdminUsersPage: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [error, setError] = useState<string | undefined>();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("authToken");
        if (!token) {
            navigate("/login");
            return;
        }

        const fetchData = async () => {
            try {
                setLoading(true);
                setError(undefined);

                const res = await getUsers(page);
                const usersWrapper = res.data.users;

                setUsers(usersWrapper.data || []);
                setTotalPages(
                    usersWrapper.last_page ||
                    (usersWrapper as any).total_pages ||
                    1
                );
            } catch (err: any) {
                console.error("USERS ERROR:", err);
                setError(err?.message || "خطا در دریافت لیست کاربران");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [page, navigate]);

    const handleLogout = () => {
        localStorage.removeItem("authToken");
        navigate("/login");
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-50 p-6">
            <div className="max-w-6xl mx-auto bg-slate-900/80 border border-slate-800 rounded-3xl shadow-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-xl font-semibold">Users</h1>
                    <button
                        onClick={handleLogout}
                        className="text-xs px-3 py-1 rounded-full border border-slate-600 hover:bg-slate-800"
                    >
                        Logout
                    </button>
                </div>

                {loading && <p className="text-sm">در حال دریافت کاربران...</p>}
                {error && <p className="text-sm text-red-400 mb-3">{error}</p>}

                {!loading && !error && users.length === 0 && (
                    <p className="text-sm text-slate-400">کاربری یافت نشد.</p>
                )}

                {!loading && users.length > 0 && (
                    <>
                        <UserTable users={users} />
                        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
                    </>
                )}
            </div>
        </div>
    );
};
