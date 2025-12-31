import { useEffect, useState } from "react"
import Backdrop from "../../layouts/Backdrop/Backdrop"
import { X } from "lucide-react"
import type { PopUpPilihEntity } from "./PopupPilihEntity"
import FilterUtils from "@/utils/filter-utils"

interface PopupPilihProps<T extends object> {
	showPopup: boolean
	setShowPopup: (val: boolean) => void
	popUpPilihEntity: PopUpPilihEntity<T>
}

// Helper function untuk ambil key dengan tipe aman
function getKeys<T extends object>(obj: T): (keyof T)[] {
	return Object.keys(obj) as (keyof T)[]
}

export default function PopupPilih<T extends object>(props: PopupPilihProps<T>) {
	const { showPopup, setShowPopup, popUpPilihEntity } = props

	const popupTitle = popUpPilihEntity.popupTitle
	const tableContent = popUpPilihEntity.tableContent
	const onClick = popUpPilihEntity.onClick
	const onClose = popUpPilihEntity.onClose

	const [tableDataFilter, setTableDataFilter] = useState<Record<string, string>>({})
	const [isAnimating, setIsAnimating] = useState(false)
	const [displayContent, setDisplayContent] = useState(false)

	const click = (row: T) => {
		setIsAnimating(false)
		setTimeout(() => {
			setShowPopup(false)
			setTableDataFilter({})
			onClick(row)
		}, 300)
	}

	const close = () => {
		setIsAnimating(false)
		setTimeout(() => {
			setShowPopup(false)
			setTableDataFilter({})
			onClose()
		}, 300)
	}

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

	return (
		<>
			{displayContent && <Backdrop close={close} />}

			{displayContent && (
				<div
					className={`
						fixed top-10 left-1/2 -translate-x-1/2 z-[60] w-[95vw] md:w-[70vw] px-4 
						transition-all duration-300 ease-in-out 
						${isAnimating ? "opacity-100 scale-100" : "opacity-0 scale-95"} 
					`}
				>
					<div className="bg-popup-background rounded-4xl shadow-lg p-6 md:p-10">
						{/* Header Popup */}
						<div className="flex justify-between items-center pb-3 mb-4 border-b-4 border-main-one">
							<h2 className="text-2xl font-semibold text-gray-800 line-clamp-1">
								{popupTitle ? popupTitle.toUpperCase().replace("_", " ") : "SELECT"}
							</h2>

							<button
								onClick={close}
								className="text-gray-600 hover:text-black text-3xl font-bold mr-1 cursor-pointer transition-all duration-300"
							>
								<X size={30} strokeWidth={3} />
							</button>
						</div>

						{/* Konten Tabel */}
						<div className="flex-1 overflow-hidden">
							{tableContent.length === 0 ? (
								<table className="w-full text-left text-sm text-gray-500">
									<thead className="text-xs text-gray-700 uppercase bg-gray-50">
										<tr>
											<th scope="col" className="px-6 py-3 text-lg">
												No data available yet!
											</th>
										</tr>
									</thead>
								</table>
							) : (
								<div className="max-h-[65vh] overflow-y-auto">
									<table className="w-full text-center text-sm text-gray-800">
										<thead className="text-xs text-white uppercase bg-main-one sticky top-0 z-10">
											<tr>
												{getKeys(tableContent[0]).map((key) => (
													<th key={`filter-${String(key)}`} scope="col" className="px-6 py-3">
														<label className="label-filter-popup">
															{String(key).replace("_", " ")} :
														</label>
														<input
															type="text"
															id={String(key)}
															name={String(key)}
															value={tableDataFilter[String(key)] || ""}
															onChange={(event) =>
																setTableDataFilter((prevState) => ({
																	...prevState,
																	[event.target.name]: event.target.value,
																}))
															}
															className="input-filter-popup"
														/>
													</th>
												))}
											</tr>
										</thead>

										<tbody>
											{tableContent
												.filter((row) =>
													FilterUtils.FilterTable(
														row as Record<string, string | number | null | undefined>,
														tableDataFilter
													)
												)
												.map((row, index) => (
													<tr
														key={`rowSelectTable-${index}`}
														onClick={() => click(row)}
														className="bg-white hover:bg-gray-200 cursor-pointer"
													>
														{getKeys(row).map((key) => (
															<td key={`${index}-key${String(key)}`} className="px-6 py-4">
																{String(row[key])}
															</td>
														))}
													</tr>
												))}
										</tbody>
									</table>
								</div>
							)}
						</div>
					</div>
				</div>
			)}
		</>
	)
}
