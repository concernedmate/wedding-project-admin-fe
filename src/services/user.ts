import { BASE_URL } from "../constants"
import type { AdminEntity, FormAdminEntity } from "../entities/AuthContextEntity"
import FetchUtils from "../utils/fetch"

interface AddAdminData {
	username: string
	email: string
	grup: string
}

class AdminService {
	static async GetAllAdmin(): Promise<AdminEntity[]> {
		const resp = await FetchUtils.fetchData<AdminEntity[]>(`${BASE_URL}/api/v1/admin`)

		if (resp.status !== 200) {
			throw new Error(resp.message)
		}
		if (resp.data == undefined) {
			throw new Error("invalid data response")
		}

		for (let i = 0; i < resp.data.length; i++) {
			if (typeof resp.data[i].admin_id != "number") { throw new Error("invalid admin_id value") }
			if (typeof resp.data[i].email != "string") { throw new Error("invalid email value") }
			if (typeof resp.data[i].grup != "string") { throw new Error("invalid grup value") }
			if (new Date(resp.data[i].created_at).toString() == "Invalid Date") { throw new Error("invalid created_at value") }
		}

		return resp.data
	}

	static async GetAllRoles(): Promise<string[]> {
		return ['SuperAdmin', 'Admin', 'Editor', 'Viewer', 'Moderator', 'Contributor', 'Analyst', 'Developer', 'Support', 'Manager']
	}

	static async AddAdmin(data: AddAdminData): Promise<{ message: string }> {
		const resp = await FetchUtils.fetchData(`${BASE_URL}/api/v1/admin`,
			{
				method: 'POST',
				body: JSON.stringify({ ...data }),
				headers: { "Content-Type": "application/json" }
			}
		)

		if (resp.status !== 200) {
			throw new Error(resp.message)
		}

		return resp
	}

	static async UpdateAdmin(admin_id: number, fields: FormAdminEntity): Promise<{ message: string }> {
		const resp = await FetchUtils.fetchData(`${BASE_URL}/api/v1/admin`,
			{
				method: 'PATCH',
				body: JSON.stringify({ admin_id, fields }),
				headers: { "Content-Type": "application/json" }
			}
		)

		if (resp.status !== 200) {
			throw new Error(resp.message)
		}

		return resp
	}

	static async DeleteAdmin(admin_id: number): Promise<{ message: string }> {
		const resp = await FetchUtils.fetchData(`${BASE_URL}/api/v1/admin`,
			{
				method: 'DELETE',
				body: JSON.stringify({ admin_id }),
				headers: { "Content-Type": "application/json" }
			}
		)

		if (resp.status !== 200) {
			throw new Error(resp.message)
		}

		return resp
	}
}

export { AdminService }