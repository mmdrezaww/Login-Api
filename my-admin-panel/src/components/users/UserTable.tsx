// src/components/users/UserTable.tsx

import React from "react";
import type { User } from "../../types/user";

type UserTableProps = {
    users: User[];
};

const getRoleLabel = (role: User["role"]) => {
    if (!role) return "-";
    if (typeof role === "string") return role;
    if (typeof role === "object") {
        return role.fa || role.en || role.id || "-";
    }
    return String(role);
};

export const UserTable: React.FC<UserTableProps> = ({ users }) => {
    return (
        <div className="overflow-x-auto">
            <table className="min-w-full text-sm border-collapse">
                <thead>
                <tr className="bg-slate-800/70 text-slate-200">
                    <th className="px-3 py-2 border-b border-slate-700 text-left">ID</th>
                    <th className="px-3 py-2 border-b border-slate-700 text-left">First name</th>
                    <th className="px-3 py-2 border-b border-slate-700 text-left">Last name</th>
                    <th className="px-3 py-2 border-b border-slate-700 text-left">Phone</th>
                    <th className="px-3 py-2 border-b border-slate-700 text-left">Email</th>
                    <th className="px-3 py-2 border-b border-slate-700 text-left">Role</th>
                    <th className="px-3 py-2 border-b border-slate-700 text-left">Created at</th>
                </tr>
                </thead>
                <tbody>
                {users.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-800/60 transition-colors">
                        <td className="px-3 py-2 border-b border-slate-800 text-xs text-slate-300">
                            {u.id}
                        </td>
                        <td className="px-3 py-2 border-b border-slate-800">{u.first_name}</td>
                        <td className="px-3 py-2 border-b border-slate-800">{u.last_name}</td>
                        <td className="px-3 py-2 border-b border-slate-800">{u.phone}</td>
                        <td className="px-3 py-2 border-b border-slate-800">{u.email}</td>
                        <td className="px-3 py-2 border-b border-slate-800">
                            {getRoleLabel(u.role)}
                        </td>
                        <td className="px-3 py-2 border-b border-slate-800 text-xs text-slate-400">
                            {typeof u.created_at === "string"
                                ? u.created_at
                                : u.created_at?.sh_data || u.created_at?.en_data || "-"}
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};
