import { useEffect, useCallback } from "react"
import { CheckCircle, AlertTriangle, AlertCircle } from "lucide-react"
import { useApp } from "@/context/AppContext"

export default function Alert() {
	const { alert, hideAlert } = useApp()

	const handleOk = useCallback(() => {
		if (alert?.onOk) {
			alert.onOk()
		}
		hideAlert()
	}, [alert, hideAlert])

	const handleCancel = useCallback(() => {
		hideAlert()
	}, [hideAlert])

	useEffect(() => {
		if (alert && !alert.withOk) {
			const timer = setTimeout(() => {
				hideAlert()
			}, (alert.delay ?? 5) * 1000)
			return () => clearTimeout(timer)
		}
	}, [alert, hideAlert])

	if (!alert) return null

	const getSymbol = () => {
		switch (alert.type) {
			case 'success':
				return <CheckCircle className="w-full h-full" />
			case 'error':
				return <AlertCircle className="w-full h-full" />
			case 'warning':
				return <AlertTriangle className="w-full h-full" />
			case 'info':
				return <AlertCircle className="w-full h-full" />
			default:
				return <CheckCircle className="w-full h-full" />
		}
	}

	const getSymbolBgColor = () => {
		switch (alert.type) {
			case 'success':
				return 'bg-btn-success'
			case 'error':
				return 'bg-btn-danger'
			case 'warning':
				return 'bg-btn-warning'
			case 'info':
				return 'bg-blue-500'
			default:
				return 'bg-btn-success'
		}
	}

	const getAnimationClass = () => {
		switch (alert.type) {
			case 'success':
				return 'animate-done'
			case 'error':
				return 'animate-critical'
			case 'warning':
				return 'animate-warning'
			case 'info':
				return 'animate-bounce'
			default:
				return 'animate-done'
		}
	}

	return <div onClick={handleCancel} className="backdrop-alert">
		<div className="relative w-[85vw] h-[40vh] p-1 md:p-4 justify-end rounded-4xl bg-alert-background flex flex-col items-center md:h-1/2 md:w-1/2" onClick={(e) => e.stopPropagation()}>
			<div className={`
                    absolute top-0 left-1/2 translate-[-50%]
                    w-[25vw] md:w-[7vw]
                    aspect-square rounded-full
                    border-8 border-alert-background
                    p-2
                    text-white
                    flex justify-center items-center
                    ${getSymbolBgColor()} ${getAnimationClass()}
                `}>
				{getSymbol()}
			</div>

			<div className="h-[calc(100%-(25vw/2))] md:h-[calc(100%-7vw)] w-full flex flex-col gap-1 justify-between items-center">
				<div className="flex-1 w-full flex justify-center items-center p-3 text-center text-wrap overflow-x-hidden overflow-y-auto font-bold
                                     text-lg md:text-3xl">
					{alert.message}
				</div>

				<div className="h-auto w-full flex flex-row justify-center items-center gap-x-4 py-6 md:items-end">
					{alert.withOk &&
						<button className="btn-danger-alert" onClick={handleCancel}>
							Close
						</button>
					}
					<button className="btn-primary-alert" onClick={handleOk}>
						Ok
					</button>
				</div>
			</div>
		</div>
	</div>
}