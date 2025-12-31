import React, { useEffect, useState } from "react"
import { X } from "lucide-react"
import Backdrop from "../../layouts/Backdrop/Backdrop"

interface PopupProps {
	popupTitle?: string
	showPopup: boolean
	setShowPopup: (show: boolean) => void
	popupContent: React.ReactNode
}

function Popup({ popupTitle, showPopup, setShowPopup, popupContent }: PopupProps) {
	const [isAnimating, setIsAnimating] = useState(false)
	const [displayContent, setDisplayContent] = useState(false)

	useEffect(() => {
		if (showPopup) {
			setDisplayContent(true)
			const timer = setTimeout(() => {
				setIsAnimating(true)
			}, 50)
			return () => clearTimeout(timer)
		} else {
			setIsAnimating(false)
			const timer = setTimeout(() => {
				setDisplayContent(false)
			}, 300)
			return () => clearTimeout(timer)
		}
	}, [showPopup])

	if (!displayContent) return null

	const handleClose = () => {
		setShowPopup(false)
	}

	return <>
		{/* Backdrop */}
		<Backdrop close={handleClose} />

		{/* Modal */}
		<div
			className={`
					fixed top-10 left-1/2 -translate-x-1/2 z-[60] w-[95vw] md:w-[70vw] px-4
					transition-all duration-300 ease-in-out
					${isAnimating ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
				`}
		>
			<div className="bg-popup-background rounded-4xl shadow-lg border border-gray-200 p-6 md:p-10">
				{/* Header */}
				<div className="flex justify-between items-center border-b-4 border-main-one pb-3 mb-4">
					<h2 className="text-2xl font-semibold uppercase line-clamp-1">
						{popupTitle?.replace(/_/g, ' ') || ' '}
					</h2>
					<button
						onClick={handleClose}
						className="text-gray-600 hover:text-black text-3xl font-bold mr-1 cursor-pointer transition-all duration-300"
					>
						<X size={30} strokeWidth={3} />
					</button>
				</div>

				{/* Content */}
				<div className="flex flex-col">{popupContent}</div>
			</div>
		</div>
	</>
}

function ButtonPopup(props: { text: string, level: "primary" | "secondary" | "danger", onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void }) {
	const { text, level, onClick } = props

	const handleOnClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
		if (onClick) {
			onClick(e)
		}
	}

	return <button
		type="button"
		className={`btn-${level}`}
		onClick={handleOnClick}
	>
		{text}
	</button>
}

export { Popup, ButtonPopup }