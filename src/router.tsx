import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppLayout from './App'
import ProtectedRoute from './context/ProtectedRoute'

import LoginPage from "./layouts/Login/Login"
import DashboardPage from './features/Dashboard/Dashboard'
import MasterUserPage from './features/Master/MasterUser'
import MasterDesignPage from './features/Master/MasterDesign'

export default function AppRouter() {

    return <BrowserRouter>
        <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/dashboard" element={<ProtectedRoute><AppLayout><DashboardPage /></AppLayout></ProtectedRoute>} />
            <Route path="/master/user" element={<ProtectedRoute><AppLayout><MasterUserPage /></AppLayout></ProtectedRoute>} />
            <Route path="/master/design" element={<ProtectedRoute><AppLayout><MasterDesignPage /></AppLayout></ProtectedRoute>} />
        </Routes>
    </BrowserRouter>
}