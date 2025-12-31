import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppRouter from './router'
import { AppProvider } from './context/AppContext'
import LoadingScreen from './layouts/LoadingScreen/LoadingScreen'
import Alert from './layouts/Alert/Alert'
import ChangePassword from './layouts/ChangePass/ChangePassword'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AppProvider>
            <AppRouter />
            <LoadingScreen />
            <Alert />
            <ChangePassword />
        </AppProvider>
    </StrictMode>,
)
