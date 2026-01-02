import type { DesignEntity } from "@/entities/DesignEntity"
import { BASE_URL } from "../constants"
import FetchUtils from "../utils/fetch"

interface InsertDesignInput {
    user_id: number
    price: number
    name: string
    build: string
}

interface UpdateDesignInput {
    design_id: number
    fields: {
        price?: number
        name?: string
        build?: string
        disabled?: boolean
    }
}

class DesignService {
    static async GetAllDesign(): Promise<DesignEntity[]> {
        const resp = await FetchUtils.fetchData<DesignEntity[]>(`${BASE_URL}/api/v1/design`)
        if (resp.status !== 200) {
            throw new Error(resp.message)
        }
        if (resp.data == undefined) {
            throw new Error("invalid data response")
        }

        return resp.data
    }

    static async InsertDesign(data: InsertDesignInput): Promise<{ message: string }> {
        const resp = await FetchUtils.fetchData(`${BASE_URL}/api/v1/design`,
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

    static async UpdateDesign(data: UpdateDesignInput): Promise<{ message: string }> {
        const resp = await FetchUtils.fetchData(`${BASE_URL}/api/v1/design`,
            {
                method: 'PATCH',
                body: JSON.stringify({ ...data }),
                headers: { "Content-Type": "application/json" }
            }
        )
        if (resp.status !== 200) {
            throw new Error(resp.message)
        }

        return resp
    }
}

export { DesignService }