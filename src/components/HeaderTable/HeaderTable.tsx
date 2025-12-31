import { FaSortUp, FaSortDown, FaFilter } from "react-icons/fa"
import { useEffect, useRef, useState } from "react"

export interface HeaderTableColumnProps<T extends object> {
	column: keyof T
	columnName?: string
	tableDataFilter: Record<string, string>
	setTableDataFilter: React.Dispatch<React.SetStateAction<Record<string, string>>>
	sortColumnChoosed: keyof T | null
	sortColumnType: "ascending" | "descending"
	setSortColumnChoosed: (col: keyof T) => void
	setSortColumnType: (type: "ascending" | "descending") => void
}

export function HeaderTableColumn<T extends object>({
	column,
	columnName,
	tableDataFilter,
	setTableDataFilter,
	sortColumnChoosed,
	sortColumnType,
	setSortColumnChoosed,
	setSortColumnType,
}: HeaderTableColumnProps<T>) {
	const [showFilter, setShowFilter] = useState(false)
	const filterRef = useRef<HTMLDivElement>(null)

	const isFiltered = !!tableDataFilter[column as string]?.trim()

	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
				setShowFilter(false)
			}
		}

		if (showFilter) {
			document.addEventListener("mousedown", handleClickOutside)
		}

		return () => {
			document.removeEventListener("mousedown", handleClickOutside)
		}
	}, [showFilter])

	return (
		<div ref={filterRef} className="relative flex items-center justify-center gap-1 group select-none">
			<span className="flex items-center justify-center gap-3">
				<div className="flex items-center justify-center gap-3 cursor-pointer"
					onClick={() => {
						setSortColumnChoosed(column)
						setSortColumnType(
							sortColumnType === "ascending" ? "descending" : "ascending"
						)
					}}
				>
					<span className="flex flex-col items-center justify-center">
						<FaSortUp className="h-[18px] mb-[-8px]" style={{ color: sortColumnChoosed === column && sortColumnType === "descending" ? "var(--secondary-color)" : "silver" }} />
						<FaSortDown className="h-[18px] mt-[-8px]" style={{ color: sortColumnChoosed === column && sortColumnType === "ascending" ? "var(--secondary-color)" : "silver" }} />
					</span>

					<label className="cursor-pointer">{columnName ?? (column as string)}</label>
				</div>

				<button className={`text-gray-400 hover:text-main-two cursor-pointer transition-colors ${isFiltered ? "text-main-two" : ""}`}
					onClick={() => {
						setShowFilter((prev) => !prev)
					}}
				>
					<FaFilter />
				</button>
			</span>

			{showFilter && (
				<div className="absolute top-full right-0 mt-1 bg-main-one shadow-lg rounded-xl p-4 z-50 w-56">
					<input
						type="text"
						placeholder={`Filter ${columnName ?? (column as string)}`}
						value={tableDataFilter[column as string] || ""}
						className="w-full border-2 border-main-two rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-main-two"
						onChange={(event) => {
							setTableDataFilter((prev) => {
								const newData = { ...prev }
								newData[column as string] = event.target.value
								return newData
							})
						}}
					/>
				</div>
			)}
		</div>
	)
}
