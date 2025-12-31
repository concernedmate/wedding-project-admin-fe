import { useRef, useState } from "react"
import { sidebarData } from "./SidebarData"
import { ChevronRight } from "lucide-react"
import logo from "../../assets/images/logo.png"
import { useLocation, useNavigate } from "react-router-dom"
import { useIsTabletMobile } from "@/hooks/useIsMobile"
import TooltipPortal from "@/components/TooltipPortal/TooltipPortal"

type SidebarProps = {
	isCollapsed: boolean
	isSidebarOpen: boolean
	setIsSidebarOpen: (open: boolean) => void
}

const Sidebar = ({ isCollapsed, isSidebarOpen, setIsSidebarOpen }: SidebarProps) => {
	const location = useLocation()
	const activePath = location.pathname


	const [hoveredItem, setHoveredItem] = useState<string | null>(null)
	const tooltipRefs = useRef<Record<string, HTMLButtonElement | null>>({})

	const initialOpenMenu = sidebarData.find(item =>
		item.children?.some(child => child.path === activePath)
	)?.title || null

	const [openMenu, setOpenMenu] = useState<string | null>(initialOpenMenu)

	const navigate = useNavigate()
	const isTabletMobile = useIsTabletMobile()

	function toggleSubmenu(title: string) {
		setOpenMenu((prevTitle) => (prevTitle === title ? null : title))
	}

	function handleClick(path: string) {
		navigate(path)
		if (window.innerWidth < 1024) {
			setIsSidebarOpen(false)
		}
	}

	return <>
		{isSidebarOpen && isTabletMobile && (
			<div
				className="fixed inset-0 bg-black bg-opacity-50 z-30"
				onClick={() => setIsSidebarOpen(false)}
			></div>
		)}

		<aside
			className={`flex flex-col p-3 bg-main-one text-main-two ${isTabletMobile
				? `fixed top-0 left-0 z-40 h-full shadow-lg transition-transform duration-500 w-4/5 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`
				: `h-screen shadow-sm transition-all duration-500 ${isCollapsed ? "w-20" : "w-80"}`
				}
			`}
		>
			{/* Logo */}
			<div className={`flex items-center ${isCollapsed ? "justify-center py-2" : "justify-start px-4"} gap-2 mb-6`}>
				<img
					src={logo}
					alt="Logo"
					className={`transition-all duration-300 ${isCollapsed ? "w-16" : "w-24"} h-auto`}
				/>
				{!isCollapsed && (
					<div className="text-3xl font-semibold text-white ultraFont">
						Admin
					</div>
				)}
			</div>

			{/* Navigation */}
			<nav className="flex-1 space-y-1">
				{sidebarData.map((item) => {
					const hasChildren = !!item.children
					const isOpen = openMenu === item.title
					const isParentActive = item.path === activePath
					const isSubmenuActive = item.children?.some((child) => child.path === activePath)

					return (
						<div key={item.title}>
							<div className="relative group">
								<button
									ref={(el) => {
										tooltipRefs.current[item.title] = el
									}}
									onMouseEnter={() => setHoveredItem(item.title)}
									onMouseLeave={() => setHoveredItem(null)}
									onClick={() => {
										if (hasChildren) {
											toggleSubmenu(item.title)
										} else {
											handleClick(item.path)
											if (openMenu !== null) {
												setOpenMenu(null)
											}
										}
									}}
									className={`flex items-center w-full rounded-md transition-all cursor-pointer ${isCollapsed ? "px-2 py-2 justify-center" : "px-6 py-3 gap-4"
										} ${isParentActive || isSubmenuActive
											? "bg-main-one-hover text-secondary-hover"
											: "text-secondary-hover hover:bg-main-one-hover"
										}`}
								>
									<span className="flex-shrink-0">{item.icon}</span>
									<span
										className={`
											text-xl font-medium 
											whitespace-nowrap overflow-hidden
											transition-all duration-300 ease-in-out origin-left 
											${isCollapsed
												? 'opacity-0 scale-x-0 w-0'
												: 'opacity-100 scale-x-100 w-auto'
											}
										`}
									>
										{item.title}
									</span>
									{!isCollapsed && hasChildren && (
										<span className="ml-auto">
											<ChevronRight
												size={20}
												strokeWidth={4}
												className={`transition-transform duration-500 ${isOpen ? "rotate-90" : ""}`}
											/>
										</span>
									)}
								</button>

								<TooltipPortal
									text={item.title}
									parentRef={{ current: tooltipRefs.current[item.title] }}
									show={isCollapsed && hoveredItem === item.title}
								/>
							</div>

							{/* Submenu */}
							{hasChildren && (
								<div
									className={`overflow-hidden transition-all duration-500 ease-in-out text-white ${isOpen ? "max-h-[500px]" : "max-h-0"
										} mt-1`}
								>
									<div className="space-y-1">
										{item.children.map((child) => {
											const isChildActive = child.path === activePath
											return (
												<div key={child.title} className="relative group">
													<button
														ref={(el) => {
															tooltipRefs.current[`${item.title}-${child.title}`] = el;
														}}
														onMouseEnter={() => setHoveredItem(`${item.title}-${child.title}`)}
														onMouseLeave={() => setHoveredItem(null)}
														onClick={() => handleClick(child.path)}
														className={`flex items-center w-full rounded-md transition-all cursor-pointer ${isCollapsed ? "px-2 py-2 justify-center" : "py-3 gap-4 pl-10 pr-6"
															} ${isChildActive
																? "bg-main-one-hover text-secondary-hover font-medium"
																: "text-secondary-hover hover:bg-main-one-hover"
															}`}
													>
														<div className="flex-shrink-0">{child.icon}</div>
														{!isCollapsed && <span className="text-lg font-medium">{child.title}</span>}
													</button>

													<TooltipPortal
														text={child.title}
														parentRef={{ current: tooltipRefs.current[`${item.title}-${child.title}`] }}
														show={isCollapsed && hoveredItem === `${item.title}-${child.title}`}
													/>
												</div>
											)
										})}
									</div>
								</div>
							)}
						</div>
					)
				})}
			</nav>
		</aside>
	</>
}

export default Sidebar
