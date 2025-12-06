// src/App.tsx

import React from "react";
import {Routes, Route, Navigate} from "react-router-dom";
import {LoginPage} from "./pages/LoginPage";
import {AdminUsersPage} from "./pages/AdminUsersPage";
import {ProtectedRoute} from "./components/routes/ProtectedRoute";

const App: React.FC = () => {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage/>}/>
            <Route
                path="/admin/user"
                element={
                    <ProtectedRoute>
                        <AdminUsersPage/>
                    </ProtectedRoute>
                }
            />
            <Route path="*" element={<Navigate to="/login" replace/>}/>
        </Routes>
    );
};

export default App;
