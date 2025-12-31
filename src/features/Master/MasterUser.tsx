import { HeaderTableColumn } from "@/components/HeaderTable/HeaderTable"
import InputForm from "@/components/InputForm/InputForm"
import { ButtonPopup, Popup } from "@/components/Popup/Popup"
import PopupPilih from "@/components/Popup/PopupPilih"
import type { PopUpPilihEntity } from "@/components/Popup/PopupPilihEntity"
import { useApp } from "@/context/AppContext"
import type { AdminEntity, FormAdminEntity } from "@/entities/AuthContextEntity"
import { AdminService } from "@/services/user"
import ExcelUtils from "@/utils/excel"
import filterUtils from "@/utils/filter-utils"
import { CirclePlus, Pencil, RefreshCcw } from "lucide-react"
import { useEffect, useState } from "react"
import { FaRegFileExcel } from "react-icons/fa"

export default function MasterUserPage() {

	const { setShowLoading, showAlertFunction } = useApp()

	// ========================================= STATE VIEW =========================================  //
	const [tableData, setTableData] = useState<AdminEntity[]>([])
	const [tableDataCache, setTableDataCache] = useState<AdminEntity[]>([])
	const [tableDataFilter, setTableDataFilter] = useState<{ [key: string]: string }>({})

	const [sortColumnChoosed, setSortColumnChoosed] = useState<keyof AdminEntity | null>(null)
	const [sortColumnType, setSortColumnType] = useState<"ascending" | "descending">("ascending")

	const [selectedData, setSelectedData] = useState<AdminEntity | null>(null)
	const [formData, setFormData] = useState<FormAdminEntity | null>(null)

	const [showPopup, setShowPopup] = useState(false)

	const [showPopupPilih, setShowPopupPilih] = useState(false)
	const [popUpPilihEntity, setPopUpPilihEntity] = useState<PopUpPilihEntity<{ role: string }> | null>(null)
	// ========================================= STATE VIEW =========================================  //


	// ========================================= SHORT & FILTER =========================================  //
	const handleFilterAndSort = () => {
		const table_filtered = tableDataCache
			.filter((row) => filterUtils.FilterTable<AdminEntity>(row, tableDataFilter))
			.sort((a, b) => {
				if (!sortColumnChoosed) return 0
				if (sortColumnType === "ascending") {
					return filterUtils.SortingTable<AdminEntity>(a, b, sortColumnChoosed)
				} else {
					return filterUtils.SortingTable<AdminEntity>(b, a, sortColumnChoosed)
				}
			})

		setTableData(table_filtered)
	}

	function headerTable(column: keyof AdminEntity, columnName?: string) {
		return (
			<HeaderTableColumn<AdminEntity>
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
	async function handleSelectGrup() {
		setShowPopup(false)
		setShowLoading(true)

		try {
			const resp = await AdminService.GetAllRoles()
			const formatted = resp.map(role => ({ role }))

			setPopUpPilihEntity({
				popupTitle: "Select Role",
				tableContent: formatted,
				onClick: row => {
					setFormData(prev => ({
						...prev,
						grup: row.role
					}))
					setShowPopup(true)
				},
				onClose: () => {
					setShowPopupPilih(false)
					setShowPopup(true)
				}
			})

			setShowPopupPilih(true)
		} catch (error) {
			showAlertFunction({
				message: error instanceof Error ? error.message : String(error),
				type: "error"
			})
		} finally {
			setShowLoading(false)
		}
	}

	function handleShowPopup(row?: AdminEntity) {
		setSelectedData(row ?? null)
		setFormData(null)
		setShowPopup(true)
	}

	async function handleSaveAdd(e: React.FormEvent) {
		e.preventDefault()
		setShowLoading(true)

		try {
			if (!formData) throw new Error("Form data is empty")
			if (!formData.email) throw new Error("Email is required")
			if (!formData.username) throw new Error("Username is required")
			if (!formData.grup) throw new Error("Role is required")

			const response = await AdminService.AddAdmin({
				email: formData.email,
				username: formData.username,
				grup: formData.grup
			})

			await generateData()
			setFormData(null)
			setShowPopup(false)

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

			const response = await AdminService.UpdateAdmin(selectedData.admin_id, formData)

			await generateData()
			setFormData(null)
			setSelectedData(null)
			setShowPopup(false)

			showAlertFunction({ message: response.message, type: "success", delay: 3 })
		} catch (error) {
			showAlertFunction({ message: error instanceof Error ? error.message : String(error), type: "error" })
		} finally {
			setShowLoading(false)
		}
	}

	async function handleDelete() {
		if (!selectedData?.admin_id) return

		showAlertFunction({
			message: `Are you sure you want to delete '${selectedData.username}'?`,
			type: "warning",
			withOk: true,
			onOk: async () => {
				setShowLoading(true)
				try {
					const response = await AdminService.DeleteAdmin(selectedData.admin_id)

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
			const response = await AdminService.GetAllAdmin()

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

		const column = ["username", "grup"]
		const values: { [key: string]: string }[] = []
		for (let i = 0; i < tableData.length; i++) {
			values.push({
				username: tableData[i].username,
				grup: tableData[i].grup ?? '',
			})
		}

		ExcelUtils.export(`Master Users List`, column, values)
	}
	// ========================================= IMPORT AND EXPORT EXCEL =========================================  //


	return (
		<>
			{/* Header */}
			<div className="w-full flex items-start md:items-end justify-between flex-col md:flex-row px-4 py-3">
				<h1 className="text-3xl md:text-4xl font-medium mb-3 md:mb-0">Master User</h1>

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
								<th>
									{headerTable("username", "Username")}
								</th>
								<th>
									{headerTable("email", "Email")}
								</th>
								<th>
									{headerTable("grup", "Role")}
								</th>
								<th>Action</th>
							</tr>
						</thead>

						<tbody>
							{tableData.length > 0 ? (
								tableData.map((user, index) => (
									<tr key={user.admin_id}>
										<td>{index + 1}</td>
										<td>{user.username}</td>
										<td>{user.email}</td>
										<td>{user.grup}</td>
										<td className="btn-action" onClick={() => handleShowPopup(user)}>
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
				popupTitle={selectedData ? "Edit User" : "Add User"}
				showPopup={showPopup}
				setShowPopup={setShowPopup}
				popupContent={<>
					<form onSubmit={selectedData ? handleSaveUpdate : handleSaveAdd} className="body-popup">
						<div className="flex-1 flex flex-col gap-1 px-1">
							<InputForm<FormAdminEntity>
								label="Username"
								formKey="username"
								type="text"
								setForm={setFormData}
								value={formData?.username}
								original_value={selectedData?.username}
							/>

							<InputForm<FormAdminEntity>
								label="Role"
								formKey="grup"
								type="text"
								onClick={handleSelectGrup}
								value={formData?.grup}
								original_value={selectedData?.grup}
								popupPilih={true}
								placeholder="Select Role"
							/>
						</div>

						<div className="flex-1 flex flex-col gap-1 px-1">
							<InputForm<FormAdminEntity>
								label="Email"
								formKey="email"
								type="text"
								setForm={setFormData}
								value={formData?.email}
								original_value={selectedData?.email}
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