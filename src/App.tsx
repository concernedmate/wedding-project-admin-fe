import Sidebar from "./layouts/Sidebar/Sidebar"
import Header from "./layouts/Header/Header"
import { useState, type ReactNode } from "react"
import './App.css'

interface AppProps {
    children?: ReactNode
}

export default function App({ children }: AppProps) {

    const [isCollapsed, setIsCollapsed] = useState(false)
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    function toggleSidebar() {
        if (window.innerWidth >= 1024) {
            setIsCollapsed(!isCollapsed)
        } else {
            setIsSidebarOpen(!isSidebarOpen)
        }
    }

    return <div className="flex w-screen h-screen overflow-hidden">
        <Sidebar
            isCollapsed={isCollapsed}
            isSidebarOpen={isSidebarOpen}
            setIsSidebarOpen={setIsSidebarOpen}
        />

        <div className="flex-1 h-full flex flex-col overflow-hidden">
            <Header onToggleSidebar={toggleSidebar} />
            <main className="flex-1 w-full flex flex-col overflow-hidden">
                {children}
            </main>
        </div>
    </div>
}