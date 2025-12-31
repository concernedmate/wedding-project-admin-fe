import { useApp } from "@/context/AppContext"
import Backdrop from "../Backdrop/Backdrop"
import { useEffect, useState } from "react"
import { X, Eye, EyeOff } from "lucide-react"

export default function ChangePassword() {
	const { showChangePassword, setShowChangePassword } = useApp()
	const [isAnimating, setIsAnimating] = useState(false)
	const [displayContent, setDisplayContent] = useState(false)

	const [currentPassword, setCurrentPassword] = useState("")
	const [newPassword, setNewPassword] = useState("")
	const [confirmPassword, setConfirmPassword] = useState("")

	const [showCurrent, setShowCurrent] = useState(false)
	const [showNew, setShowNew] = useState(false)
	const [showConfirm, setShowConfirm] = useState(false)

	function handleClose() {
		setCurrentPassword("")
		setNewPassword("")
		setConfirmPassword("")
		setShowChangePassword(false)
	}

	function handleSubmit(e: React.FormEvent) {
		e.preventDefault()
		if (isValidPassword && newPassword === confirmPassword) {
			console.log("Password changed successfully!")
			// TODO
			handleClose()
		}
	}

	const passwordRules = [
		{ label: "Minimum 8 characters", valid: newPassword.length >= 8 },
		{ label: "Contains capital letters", valid: /[A-Z]/.test(newPassword) },
		{ label: "Contains lowercase letters", valid: /[a-z]/.test(newPassword) },
		{ label: "Contains numbers", valid: /[0-9]/.test(newPassword) },
		{ label: "Contains symbols (!@#$%^&*)", valid: /[!@#$%^&*]/.test(newPassword) },
	]

	const isValidPassword = passwordRules.every(rule => rule.valid)

	useEffect(() => {
		if (showChangePassword) {
			setDisplayContent(true)
			const timer = setTimeout(() => setIsAnimating(true), 50)
			return () => clearTimeout(timer)
		} else {
			setIsAnimating(false)
			const timer = setTimeout(() => setDisplayContent(false), 300)
			return () => clearTimeout(timer)
		}
	}, [showChangePassword])

	if (!displayContent) return null

	return (
		<>
			<Backdrop close={handleClose} />

			<div
				className={`
					fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[60]
					w-[95vw] md:w-[75vw] lg:w-[50vw] px-4 transition-all duration-300 ease-in-out
					${isAnimating ? "opacity-100 scale-100" : "opacity-0 scale-95"}
				`}
			>
				<div className="bg-popup-background rounded-4xl shadow-lg border border-gray-200 p-6 md:p-12">
					<div className="flex justify-between items-center border-b-4 border-main-one pb-1 md:pb-3 mb-4">
						<h2 className="text-2xl font-semibold uppercase line-clamp-1">
							Change Password
						</h2>
						<button
							onClick={handleClose}
							className="text-gray-600 hover:text-black text-3xl font-bold mr-1 cursor-pointer transition-all duration-300"
						>
							<X size={30} strokeWidth={3} />
						</button>
					</div>

					<form onSubmit={handleSubmit} className="flex flex-col gap-3">
						<div>
							<label className="label-form-popup">Current Password</label>
							<div className="relative">
								<input
									type={showCurrent ? "text" : "password"}
									value={currentPassword}
									onChange={(e) => setCurrentPassword(e.target.value)}
									className="input-form-change"
									required
								/>
								<button
									type="button"
									onClick={() => setShowCurrent(!showCurrent)}
									className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black cursor-pointer transition-all duration-300"
									tabIndex={-1}
								>
									{showCurrent ? <EyeOff size={20} strokeWidth={2} /> : <Eye size={20} strokeWidth={2} />}
								</button>
							</div>
						</div>

						<div>
							<label className="label-form-popup">New Password</label>
							<div className="relative">
								<input
									type={showNew ? "text" : "password"}
									value={newPassword}
									onChange={(e) => setNewPassword(e.target.value)}
									className="input-form-change"
									required
								/>
								<button
									type="button"
									onClick={() => setShowNew(!showNew)}
									className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black cursor-pointer transition-all duration-300"
									tabIndex={-1}
								>
									{showNew ? <EyeOff size={20} strokeWidth={2} /> : <Eye size={20} strokeWidth={2} />}
								</button>
							</div>

							<ul className="mt-2 text-sm space-y-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
								{passwordRules.map((rule, i) => (
									<li
										key={i}
										className={`flex items-center gap-2 ${rule.valid ? "text-main-three" : "text-gray-500"}`}
									>
										<span
											className={`w-2 h-2 rounded-full ${rule.valid ? "bg-main-three" : "bg-gray-400"}`}
										/>
										{rule.label}
									</li>
								))}
							</ul>
						</div>

						<div>
							<label className="label-form-popup">Confirm New Password</label>
							<div className="relative">
								<input
									type={showConfirm ? "text" : "password"}
									value={confirmPassword}
									onChange={(e) => setConfirmPassword(e.target.value)}
									className="input-form-change"
									required
								/>
								<button
									type="button"
									onClick={() => setShowConfirm(!showConfirm)}
									className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black cursor-pointer transition-all duration-300"
									tabIndex={-1}
								>
									{showConfirm ? <EyeOff size={20} strokeWidth={2} /> : <Eye size={20} strokeWidth={2} />}
								</button>
							</div>
						</div>
					</form>

					<div className="flex items-center justify-between mt-4">
						<button
							onClick={handleClose}
							className="px-6 md:px-9 py-3 shadow-one rounded-full font-semibold transition-all duration-300 text-white bg-danger hover:bg-danger-hover cursor-pointer"
						>
							Close
						</button>

						<button
							type="submit"
							className={`px-6 md:px-9 py-3 shadow-one rounded-full font-semibold transition-all duration-300 cursor-pointer
								${isValidPassword && newPassword === confirmPassword
									? "bg-main-one text-white hover:bg-main-one-hover"
									: "bg-gray-300 text-gray-500 cursor-not-allowed"}
							`}
							disabled={!isValidPassword || newPassword !== confirmPassword}
						>
							Save Password
						</button>
					</div>
				</div>
			</div>
		</>
	)
}
