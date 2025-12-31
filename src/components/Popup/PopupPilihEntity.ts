export interface PopUpPilihEntity<T extends object> {
	popupTitle: string
	tableContent: T[]
	onClick: (row: T) => void
	onClose: () => void
}