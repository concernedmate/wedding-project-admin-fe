interface AlertEntity {
	message?: string
	type?: string
	delay?: number
	onClose?: () => void
	onOk?: () => void
	withOk?: boolean
	withCancel?: boolean
}

export type { AlertEntity }
