import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"
import type { AuthContextEntity } from "../entities/AuthContextEntity"
import type { AlertEntity } from "@/layouts/Alert/AlertEntity"
import { AuthService } from "@/services/auth"

interface AppContextType {
	// Login
	showLoginPage: boolean
	setShowLoginPage: (value: boolean) => void
	isAuthLoading: boolean

	// Auth Data
	authContextData?: AuthContextEntity
	setAuthContextData: (value: AuthContextEntity | undefined) => void

	logout: () => void

	// Loading
	showLoading: boolean
	setShowLoading: (value: boolean) => void

	// Alert
	alert: AlertEntity | null
	showAlertFunction: (config: AlertEntity) => void
	hideAlert: () => void

	// Change Password
	showChangePassword: boolean
	setShowChangePassword: (value: boolean) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export const AppProvider = ({ children }: { children: ReactNode }) => {
	// Login
	const [showLoginPage, setShowLoginPage] = useState(false)
	const [authContextData, setAuthContextData] = useState<AuthContextEntity>()
	const [isAuthLoading, setIsAuthLoading] = useState(true)

	// Loading
	const [showLoading, setShowLoading] = useState(false)

	// Change Password
	const [showChangePassword, setShowChangePassword] = useState(false)

	// Alert
	const [alert, setAlert] = useState<AlertEntity | null>(null)
	const showAlertFunction = useCallback(
		(config: AlertEntity) => {
			setAlert({
				message: config.message,
				type: config.type ?? 'success',
				delay: config.delay ?? 5,
				withOk: config.withOk ?? false,
				onClose: config.onClose,
				onOk: config.onOk,
			})
		},
		[]
	)
	const hideAlert = useCallback(() => setAlert(null), [])

	const logout = useCallback(() => {
		AuthService.logout()
		setAuthContextData(undefined)
	}, [])

	const refreshUser = useCallback(async () => {
		try {
			const refreshed = await AuthService.refreshLogin()
			setAuthContextData(refreshed)
		} catch {
			logout()
		} finally {
			setIsAuthLoading(false)
			setShowLoading(false)
		}
	}, [logout])

	useEffect(() => {
		if (document.cookie.includes("access_token")) {
			refreshUser()
		} else {
			setIsAuthLoading(false)
			setShowLoading(false)
		}
	}, [refreshUser])

	return <AppContext.Provider
		value={{
			showLoginPage,
			setShowLoginPage,
			isAuthLoading,
			authContextData,
			setAuthContextData,
			logout,
			showLoading,
			setShowLoading,
			alert,
			showAlertFunction,
			hideAlert,
			showChangePassword,
			setShowChangePassword,
		}}>
		{children}
	</AppContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => {
	const context = useContext(AppContext)
	if (!context) throw new Error("useApp must be used within AppProvider")
	return context
}
