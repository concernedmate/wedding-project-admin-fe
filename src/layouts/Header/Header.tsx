import { useState, useRef, useEffect, useCallback } from 'react'
import { LogOut, Menu as MenuIcon, RotateCcwKey } from "lucide-react"
import { useNavigate } from 'react-router-dom'
import { useApp } from '@/context/AppContext'

interface HeaderProps {
	onToggleSidebar: () => void
}

const Header = ({ onToggleSidebar }: HeaderProps) => {
	const [isDropdownOpen, setIsDropdownOpen] = useState(false)
	const dropdownRef = useRef<HTMLDivElement>(null)
	const imgRef = useRef<HTMLImageElement>(null)

	const { authContextData, logout, setShowChangePassword } = useApp()
	const navigate = useNavigate()

	function toggleDropdown() {
		setIsDropdownOpen(prev => !prev)
	}

	const handleLogout = useCallback(() => {
		logout()
		setIsDropdownOpen(false)
		navigate("/")
	}, [])

	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (
				dropdownRef.current && !dropdownRef.current.contains(event.target as Node) &&
				imgRef.current && !imgRef.current.contains(event.target as Node)
			) {
				setIsDropdownOpen(false)
			}
		}

		document.addEventListener("mousedown", handleClickOutside)
		return () => {
			document.removeEventListener("mousedown", handleClickOutside)
		}
	}, [])

	return (
		<header className="bg-white shadow px-5 py-2.5 flex items-center justify-between z-20 relative">
			<div className="flex items-center gap-4">
				<button onClick={onToggleSidebar} className="p-2 rounded hover:bg-gray-100 text-gray-800 cursor-pointer">
					<MenuIcon size={26} strokeWidth={3} />
				</button>
			</div>

			<div className="flex items-center gap-2 md:gap-3 relative">
				<span className="text-lg font-medium text-gray-600">{authContextData?.username ?? 'User'}</span>
				<img
					ref={imgRef}
					src="/src/assets/images/user.png"
					alt="user"
					className="w-10 h-10 rounded-full cursor-pointer"
					onClick={toggleDropdown}
				/>

				{isDropdownOpen && (
					<div
						ref={dropdownRef}
						className="absolute right-0 w-72 bg-white border border-gray-200 rounded-xl shadow-lg p-2 z-20 gap-1"
						style={{ top: 'calc(100% + 4px)' }}
					>
						<div className='w-full flex p-2 gap-2 mb-2'>
							<img
								src="/src/assets/images/user.png"
								alt="user"
								className="w-10 h-10 rounded-full cursor-pointer"
							/>

							<div className='flex-1 flex flex-col'>
								<span className="text-md font-medium text-gray-600 line-clamp-1">{authContextData?.username ?? 'User'}</span>
								<span className="text-sm text-gray-500 line-clamp-1">{authContextData?.email ?? 'User@gmail.com'}</span>
							</div>
						</div>
						<button
							onClick={() => { setShowChangePassword(true); setIsDropdownOpen(false) }}
							className="w-full flex items-center text-left rounded-lg gap-2 px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-main-one-hover cursor-pointer"
						>
							<RotateCcwKey />
							Change Password
						</button>
						<button
							onClick={handleLogout}
							className="w-full flex items-center text-left rounded-lg gap-2 px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-red-600 cursor-pointer"
						>
							<LogOut />
							Logout
						</button>
					</div>
				)}
			</div>
		</header>
	)
}

export default Header