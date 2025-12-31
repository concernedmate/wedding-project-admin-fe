import Cookies from "js-cookie"
import { BASE_URL } from "../constants"
import FetchUtils from "../utils/fetch"
import type { AuthContextEntity } from "../entities/AuthContextEntity"

class AuthService {
	static async login(email: string, password: string): Promise<AuthContextEntity> {
		if (email === '' || password === '') { throw Error("Email and password are required!") }
		try {
			const resp = await fetch(`${BASE_URL}/api/v1/auth/admin`, {
				method: "POST",
				body: JSON.stringify({ email, password }),
				headers: { "Content-Type": "application/json" }
			})
			const body = { ...(await resp.json()), status: resp.status }

			if (body.status !== 200) {
				Cookies.remove("access_token")
				throw new Error(body.message)
			} else {
				if (body.data.access_token == null) {
					throw new Error(body.message)
				}

				console.log("Login Success")
				Cookies.set("access_token", body.data.access_token)
				return { username: body.data.username, email: body.data.email, grup: body.data.grup }
			}
		} catch (error) {
			Cookies.remove("access_token")
			throw error
		}
	}

	static async refreshLogin(): Promise<AuthContextEntity> {
		if (Cookies.get("access_token") == null) { throw new Error("token not found") }
		try {
			const resp = await fetch(`${BASE_URL}/api/v1/auth/admin/refresh`, {
				method: "POST",
				headers: { "Authorization": `Bearer ${Cookies.get("access_token")}` }
			})
			if (resp.status !== 200) { throw new Error("token expired") }
			const body = await resp.json()

			console.log("Token Refreshed")
			Cookies.set("access_token", body.data.access_token)
			return { username: body.username, email: body.data.email, grup: body.data.grup }
		} catch (error) {
			Cookies.remove("access_token")
			throw error
		}
	}

	static async changePass(password: string, newpassword: string) {
		const resp = await FetchUtils.fetchData(`${BASE_URL}/api/v1/auth/admin/change_pass`, {
			method: "POST",
			body: JSON.stringify({ password, newpassword }),
			headers: { "Content-Type": "application/json" }
		})
		if (resp.status !== 200) { throw Error(resp.message) }

		return resp
	}

	static async logout() {
		Cookies.remove("access_token")
	}
}

export { AuthService }