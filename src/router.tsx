import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppLayout from './App'
import ProtectedRoute from './context/ProtectedRoute'

import LoginPage from "./layouts/Login/Login"
import DashboardPage from './features/Dashboard/Dashboard'
import MasterUserPage from './features/Master/MasterUser'

export default function AppRouter() {

    return <BrowserRouter>
        <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/dashboard" element={<ProtectedRoute><AppLayout><DashboardPage /></AppLayout></ProtectedRoute>} />
            <Route path="/master/users" element={<ProtectedRoute><AppLayout><MasterUserPage /></AppLayout></ProtectedRoute>} />
        </Routes>
    </BrowserRouter>
}