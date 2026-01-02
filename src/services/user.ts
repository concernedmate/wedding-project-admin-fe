import { BASE_URL } from "../constants"
import type { UserEntity, FormUserEntity } from "../entities/AuthContextEntity"
import FetchUtils from "../utils/fetch"

interface AddUserData {
	username: string
	password: string
	grup: string
}

class UserService {
	static async GetAllUser(): Promise<UserEntity[]> {
		const resp = await FetchUtils.fetchData<UserEntity[]>(`${BASE_URL}/api/v1/user`)

		if (resp.status !== 200) {
			throw new Error(resp.message)
		}
		if (resp.data == undefined) {
			throw new Error("invalid data response")
		}

		for (let i = 0; i < resp.data.length; i++) {
			if (typeof resp.data[i].user_id != "number") { throw new Error("invalid user_id value") }
			if (typeof resp.data[i].grup != "string") { throw new Error("invalid grup value") }
			// if (new Date(resp.data[i].created_at).toString() == "Invalid Date") { throw new Error("invalid created_at value") }
		}

		return resp.data
	}

	static async GetAllRoles(): Promise<string[]> {
		return ['User', 'Designer']
	}

	static async AddUser(data: AddUserData): Promise<{ message: string }> {
		const resp = await FetchUtils.fetchData(`${BASE_URL}/api/v1/user`,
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

	static async UpdateUser(user_id: number, fields: FormUserEntity): Promise<{ message: string }> {
		const resp = await FetchUtils.fetchData(`${BASE_URL}/api/v1/user`,
			{
				method: 'PATCH',
				body: JSON.stringify({ user_id, fields }),
				headers: { "Content-Type": "application/json" }
			}
		)

		if (resp.status !== 200) {
			throw new Error(resp.message)
		}

		return resp
	}

	static async DeleteUser(user_id: number): Promise<{ message: string }> {
		const resp = await FetchUtils.fetchData(`${BASE_URL}/api/v1/user`,
			{
				method: 'DELETE',
				body: JSON.stringify({ user_id }),
				headers: { "Content-Type": "application/json" }
			}
		)

		if (resp.status !== 200) {
			throw new Error(resp.message)
		}

		return resp
	}
}

export { UserService }