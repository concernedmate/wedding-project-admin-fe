import {
	Database,
	User,
	Package,
	CircleDollarSign,
	NotepadText,
	SquarePercent,
} from "lucide-react"
import { BiSolidCategoryAlt } from "react-icons/bi"
import { FaTags } from "react-icons/fa"
import { FaArrowRightArrowLeft } from "react-icons/fa6"
import { RiDashboardFill } from "react-icons/ri"
import { TbClipboardSmile, TbReport, TbReportMoney } from "react-icons/tb"

export const sidebarData = [
	{
		title: "Dashboard",
		path: "/dashboard",
		icon: <RiDashboardFill  size={26} />,
	},
	{
		title: "Master",
		icon: <Database size={26} />,
		children: [
			{ title: "User", path: "/master/users", icon: <User size={20} /> },
			{ title: "Category", path: "/master/product_category", icon: <BiSolidCategoryAlt  size={20} /> },
			{ title: "Tags", path: "/master/product_tags", icon: <FaTags  size={20} /> },
			{ title: "Product", path: "/master/product", icon: <Package size={20} /> },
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
