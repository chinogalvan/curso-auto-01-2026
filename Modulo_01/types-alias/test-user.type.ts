import type { UserRole } from "./user-role.type"

export type TestUser = {      
    username: string
    password: string
    isActive: boolean
    role?: UserRole //el signo de interrogacion es para hacer un campo opcional
}