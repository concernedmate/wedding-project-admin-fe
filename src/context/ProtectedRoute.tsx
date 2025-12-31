import React from "react"
import { useLocation, Navigate } from "react-router-dom"
import { useApp } from "./AppContext"
import LoadingScreen from "@/layouts/LoadingScreen/LoadingScreen"

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
	const { authContextData, isAuthLoading } = useApp()
	const location = useLocation()
	if (isAuthLoading) {
		return <LoadingScreen />
	}

	if (!authContextData) {
		return <Navigate to="/" state={{ from: location }} replace />
	}
	return <>{children}</>
}

export default ProtectedRoute
