import { useState, useEffect } from "react"

function useIsMobile(breakpoint: number = 768): boolean {
	const [isMobile, setIsMobile] = useState<boolean>(false)

	useEffect(() => {
		const handler = () => setIsMobile(window.innerWidth < breakpoint)

		handler()
		window.addEventListener("resize", handler)

		return () => window.removeEventListener("resize", handler)
	}, [breakpoint])

	return isMobile
}

function useIsTabletMobile(breakpoint: number = 1024): boolean {
	const [isTabletMobile, setIsTabletMobile] = useState<boolean>(false)

	useEffect(() => {
		const handler = () => setIsTabletMobile(window.innerWidth < breakpoint)

		handler()
		window.addEventListener("resize", handler)

		return () => window.removeEventListener("resize", handler)
	}, [breakpoint])

	return isTabletMobile
}

export { useIsMobile, useIsTabletMobile }