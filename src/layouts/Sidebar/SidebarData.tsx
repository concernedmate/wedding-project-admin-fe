import { Database, User, CircleDollarSign, NotepadText, SquarePercent, } from "lucide-react"
import { BiSolidCategoryAlt } from "react-icons/bi"
import { FaArrowRightArrowLeft } from "react-icons/fa6"
import { RiDashboardFill } from "react-icons/ri"
import { TbClipboardSmile, TbReport, TbReportMoney } from "react-icons/tb"

export const sidebarData = [
	{
		title: "Dashboard",
		path: "/dashboard",
		icon: <RiDashboardFill size={26} />,
	},
	{
		title: "Master",
		icon: <Database size={26} />,
		children: [
			{ title: "User", path: "/master/user", icon: <User size={20} /> },
			{ title: "Design", path: "/master/design", icon: <BiSolidCategoryAlt size={20} /> },
		],
	},
	{
		title: "Transaction",
		icon: <FaArrowRightArrowLeft size={26} />,
		children: [
			{ title: "Active Order", path: "/transaction/order", icon: <CircleDollarSign size={20} /> },
			{ title: "Active Discount", path: "/transaction/discount", icon: <SquarePercent size={20} /> },
		],
	},
	{
		title: "Report",
		icon: <NotepadText size={26} />,
		children: [
			{ title: "Order", path: "/report/active", icon: <TbReportMoney size={20} /> },
			{ title: "Customers", path: "/report/active", icon: <TbReport size={20} /> },
			{ title: "Reviews", path: "/report/active", icon: <TbClipboardSmile size={20} /> },
		],
	},
]
