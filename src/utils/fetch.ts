import Cookies from "js-cookie"

class FetchUtils {
	static async fetchData<T>(address: string | URL, option?: RequestInit): Promise<{ message: string; status: number; data?: T }> {
		const token = Cookies.get('access_token')

		if (option == null) { option = {} }
		option.headers = { ...option.headers, Authorization: `Bearer ${token}`, }

		const result = await fetch(address, option)
		try {
			const json = await result.json()
			return {
				status: result.status,
				message: json.message,
				data: json.data,
			}
		} catch (error: any) {
			return { status: result.status, message: error instanceof Error ? error.message : error.toString() }
		}
	}

	static async fetchNoAuth<T>(address: string | URL, option?: RequestInit): Promise<{ message: string; status: number; data?: T }> {
		const result = await fetch(address, option)
		try {
			const json = await result.json()
			return {
				status: result.status,
				message: json.message,
				data: json.data,
			}
		} catch (error: any) {
			return { status: result.status, message: error instanceof Error ? error.message : error.toString() }
		}
	}

	static async fetchFile(address: string | URL, option?: RequestInit): Promise<Response> {
		const token = Cookies.get('access_token')

		if (option == null) {
			option = { headers: { Authorization: `Bearer ${token}` } }
		} else {
			option.headers = { ...option.headers, Authorization: `Bearer ${token}` }
		}

		const result = await fetch(address, option)
		return result
	}
}

export default FetchUtils