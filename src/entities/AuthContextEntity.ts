interface AdminEntity {
    admin_id: number
    username: string
    email: string
    grup: string
    created_at: Date
}

interface FormAdminEntity {
    username?: string
    email?: string
    grup?: string
}

interface AuthContextEntity {
    username: string
    email: string
    grup: string
}

export type { AdminEntity, FormAdminEntity, AuthContextEntity }