import { HeaderTableColumn } from "@/components/HeaderTable/HeaderTable"
import InputForm from "@/components/InputForm/InputForm"
import { ButtonPopup, Popup } from "@/components/Popup/Popup"
import PopupPilih from "@/components/Popup/PopupPilih"
import type { PopUpPilihEntity } from "@/components/Popup/PopupPilihEntity"
import { useApp } from "@/context/AppContext"
import type { DesignEntity, FormDesignEntity } from "@/entities/DesignEntity"
import { DesignService } from "@/services/design"
import ExcelUtils from "@/utils/excel"
import filterUtils from "@/utils/filter-utils"
import { CirclePlus, Pencil, RefreshCcw } from "lucide-react"
import { useEffect, useState } from "react"
import { FaRegFileExcel } from "react-icons/fa"

export default function MasterDesignPage() {
	const { setShowLoading, showAlertFunction } = useApp()

	// ========================================= STATE VIEW =========================================  //
	const [tableData, setTableData] = useState<DesignEntity[]>([])
	const [tableDataCache, setTableDataCache] = useState<DesignEntity[]>([])
	const [tableDataFilter, setTableDataFilter] = useState<{ [key: string]: string }>({})

	const [sortColumnChoosed, setSortColumnChoosed] = useState<keyof DesignEntity | null>(null)
	const [sortColumnType, setSortColumnType] = useState<"ascending" | "descending">("ascending")

	const [selectedData, setSelectedData] = useState<DesignEntity | null>(null)
	const [formData, setFormData] = useState<FormDesignEntity | null>(null)

	const [showPopup, setShowPopup] = useState(false)

	const [showPopupPilih, setShowPopupPilih] = useState(false)
	const [popUpPilihEntity, setPopUpPilihEntity] = useState<PopUpPilihEntity<{ role: string }> | null>(null)
	// ========================================= STATE VIEW =========================================  //


	// ========================================= SHORT & FILTER =========================================  //
	const handleFilterAndSort = () => {
		const table_filtered = tableDataCache
			.filter((row) => filterUtils.FilterTable<DesignEntity>(row, tableDataFilter))
			.sort((a, b) => {
				if (!sortColumnChoosed) return 0
				if (sortColumnType === "ascending") {
					return filterUtils.SortingTable<DesignEntity>(a, b, sortColumnChoosed)
				} else {
					return filterUtils.SortingTable<DesignEntity>(b, a, sortColumnChoosed)
				}
			})

		setTableData(table_filtered)
	}

	function headerTable(column: keyof DesignEntity, columnName?: string) {
		return (
			<HeaderTableColumn<DesignEntity>
				column={column}
				columnName={columnName}
				tableDataFilter={tableDataFilter}
				setTableDataFilter={setTableDataFilter}
				sortColumnChoosed={sortColumnChoosed}
				sortColumnType={sortColumnType}
				setSortColumnChoosed={setSortColumnChoosed}
				setSortColumnType={setSortColumnType}
			/>
		)
	}

	useEffect(() => {
		handleFilterAndSort()
	}, [tableDataFilter, sortColumnChoosed, sortColumnType])
	// ========================================= SHORT & FILTER =========================================  //



	// ========================================= CRUD & SERVICE =========================================  //
	function handleShowPopup(row?: DesignEntity) {
		setSelectedData(row ?? null)
		setFormData(null)
		setShowPopup(true)
	}

	async function handleSaveAdd(e: React.FormEvent) {
		e.preventDefault()
		setShowLoading(true)

		try {
			if (!formData) { throw new Error("Form data is empty") }
			if (!formData.user_id) { throw new Error("user_id is required") }
			if (!formData.price) { throw new Error("price is required") }
			if (!formData.name) { throw new Error("name is required") }
			if (!formData.build) { throw new Error("build is required") }

			const response = await DesignService.InsertDesign({
				user_id: formData.user_id,
				price: formData.price,
				name: formData.name,
				build: formData.build,
			})

			setFormData(null)
			setShowPopup(false)

			await generateData()
			showAlertFunction({ message: response.message, type: "success", delay: 3 })
		} catch (error) {
			showAlertFunction({ message: error instanceof Error ? error.message : String(error), type: "error" })
		} finally {
			setShowLoading(false)
		}
	}

	async function handleSaveUpdate(e: React.FormEvent) {
		e.preventDefault()
		setShowLoading(true)

		try {
			if (!formData || !selectedData) throw new Error("Form data or selected data is empty")

			const response = await DesignService.UpdateDesign({
				design_id: selectedData.design_id,
				fields: {
					price: formData.price,
					name: formData.name,
					build: formData.build,
				}
			})

			setFormData(null)
			setSelectedData(null)
			setShowPopup(false)

			await generateData()
			showAlertFunction({ message: response.message, type: "success", delay: 3 })
		} catch (error) {
			showAlertFunction({ message: error instanceof Error ? error.message : String(error), type: "error" })
		} finally {
			setShowLoading(false)
		}
	}

	async function handleDelete() {
		if (!selectedData?.design_id) return

		showAlertFunction({
			message: `Are you sure you want to delete '${selectedData.name}'?`,
			type: "warning",
			withOk: true,
			onOk: async () => {
				setShowLoading(true)
				try {
					const response = await DesignService.UpdateDesign({
						design_id: selectedData.design_id,
						fields: {
							disabled: true,
						}
					})

					await generateData()
					setSelectedData(null)
					setShowPopup(false)
					showAlertFunction({ message: response.message, type: "success", delay: 3 })
				} catch (error) {
					showAlertFunction({ message: error instanceof Error ? error.message : String(error), type: "error" })
				} finally {
					setShowLoading(false)
				}
			}
		})
	}

	async function generateData() {
		setShowLoading(true)

		try {
			const response = await DesignService.GetAllDesign()

			setTableData(response)
			setTableDataCache(response)
			setTableDataFilter({})
		} catch (error) {
			showAlertFunction({ message: error instanceof Error ? error.message : String(error), type: "error" })
		} finally {
			setShowLoading(false)
		}
	}

	useEffect(() => {
		generateData()
	}, [])
	// ========================================= CRUD & SERVICE =========================================  //



	// ========================================= IMPORT AND EXPORT EXCEL =========================================  //
	async function handleGenerateExcel() {
		if (tableData.length == 0) { return showAlertFunction({ message: "NO DATA!", type: "error" }) }

		const column = [
			"design_id", "user_id", "price",
			"name", "build",
		]
		const values: { [key: string]: string }[] = []
		for (let i = 0; i < tableData.length; i++) {
			values.push({
				design_id: `${tableData[i].design_id}`,
				user_id: `${tableData[i].user_id}`,
				price: `${tableData[i].price}`,
				name: tableData[i].name,
				build: tableData[i].build,
			})
		}

		ExcelUtils.export(`Master Design List`, column, values)
	}
	// ========================================= IMPORT AND EXPORT EXCEL =========================================  //


	return (
		<>
			{/* Header */}
			<div className="w-full flex items-start md:items-end justify-between flex-col md:flex-row px-4 py-3">
				<h1 className="text-3xl md:text-4xl font-medium mb-3 md:mb-0">Master Design</h1>

				<div className="flex items-center space-x-2 md:space-x-4 w-full md:w-auto">
					<button onClick={() => handleGenerateExcel()} className="btn-master"><FaRegFileExcel /> Export</button>
					<button onClick={() => { setTableDataFilter({}); generateData(); setSortColumnChoosed(null); setSortColumnType("descending") }} className="btn-master"><RefreshCcw /> Reset</button>
					<button onClick={() => handleShowPopup()} className="btn-master"><CirclePlus /> Add</button>
				</div>
			</div>

			{/* Table */}
			<div className="flex-1 w-full px-4 pb-1 overflow-hidden">
				<div className="w-full h-full overflow-auto pb-1">
					<table className="table-master">
						<thead>
							<tr>
								<th>No</th>
								<th>{headerTable("design_id", "Design Id")}</th>
								<th>{headerTable("user_id", "User Id")}</th>
								<th>{headerTable("price", "Price")}</th>
								<th>{headerTable("name", "Name")}</th>
								<th>{headerTable("build", "Build")}</th>
								<th>Action</th>
							</tr>
						</thead>

						<tbody>
							{tableData.length > 0 ? (
								tableData.map((design, index) => (
									<tr key={`DESIGN-${design.design_id}`}>
										<td>{index + 1}</td>
										<td>{design.design_id}</td>
										<td>{design.user_id}</td>
										<td>{design.price}</td>
										<td>{design.name}</td>
										<td>{design.build}</td>
										<td className="btn-action" onClick={() => handleShowPopup(design)}>
											<Pencil size={15} strokeWidth={3} /> Edit
										</td>
									</tr>
								))
							) : (
								<tr>
									<td colSpan={9999} className="px-6 py-6 text-center text-gray-900">
										No data available.
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>
			</div>

			{/* Popup */}
			<Popup
				popupTitle={selectedData ? "Edit Design" : "Add Design"}
				showPopup={showPopup}
				setShowPopup={setShowPopup}
				popupContent={<>
					<form onSubmit={selectedData ? handleSaveUpdate : handleSaveAdd} className="body-popup">
						<div className="flex-1 flex flex-col gap-1 px-1">
							<InputForm<FormDesignEntity>
								label="User ID"
								formKey="user_id"
								type="number"
								setForm={setFormData}
								value={formData?.user_id}
								original_value={selectedData?.user_id}
							/>
							<InputForm<FormDesignEntity>
								label="Price"
								formKey="price"
								type="number"
								setForm={setFormData}
								value={formData?.price}
								original_value={selectedData?.price}
							/>
							<InputForm<FormDesignEntity>
								label="Name"
								formKey="name"
								type="text"
								setForm={setFormData}
								value={formData?.name}
								original_value={selectedData?.name}
							/>
							<InputForm<FormDesignEntity>
								label="Build"
								formKey="build"
								type="text"
								setForm={setFormData}
								value={formData?.build}
								original_value={selectedData?.build}
							/>
						</div>
					</form>

					<div className="flex justify-between mt-4">
						<ButtonPopup text="Close" level="danger" onClick={() => setShowPopup(false)} />

						<div className="flex gap-2 md:gap-8">
							{selectedData && (
								<ButtonPopup text="Delete" level="secondary" onClick={handleDelete} />
							)}

							<ButtonPopup text="Save" level="primary" onClick={selectedData ? handleSaveUpdate : handleSaveAdd} />
						</div>
					</div>
				</>}
			/>

			{popUpPilihEntity &&
				<PopupPilih
					showPopup={showPopupPilih}
					setShowPopup={setShowPopupPilih}
					popUpPilihEntity={popUpPilihEntity}
				/>
			}
		</>
	)
}