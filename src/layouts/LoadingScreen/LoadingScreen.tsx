import { useApp } from "@/context/AppContext"

export default function LoadingScreen() {
	const { showLoading } = useApp()

	if (showLoading) {
		return <div className="fixed top-0 left-0 w-screen h-screen flex items-center justify-center bg-popup-background z-50">
			<div className="w-40 h-40 border-[40px] border-main-one border-t-main-two rounded-full animate-spin"></div>
		</div>
	}
}