interface DesignEntity {
    design_id: number
    user_id: number
    price: number
    name: string
    build: string
    disabled: boolean
}

interface FormDesignEntity {
    user_id?: number
    price?: number
    name?: string
    build?: string
    disabled?: boolean
}

export type { DesignEntity, FormDesignEntity }