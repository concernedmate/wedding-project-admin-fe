interface UserEntity {
    user_id: number
    username: string
    grup: string
}

interface FormUserEntity {
    username?: string
    password?: string
    grup?: string
}

interface AuthContextEntity {
    username: string
    grup: string
}

export type { UserEntity, FormUserEntity, AuthContextEntity }