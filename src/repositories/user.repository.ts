import {DBUserWithPassword, User} from '../types/user'
import {DBUser} from '../types/user'
import {pool} from '../lib/db'

export async function findUserByEmail(email: string): Promise<User | null> {
    const user = await pool.query<DBUser>(
        'SELECT id, email, role, created_at FROM users WHERE email = $1', [email]
    )
    return user.rows[0] || null
}

export async function findUserByEmailWithPassword(email: string): Promise<DBUserWithPassword | null> {
    const user = await pool.query<DBUserWithPassword> (
        'SELECT id, email, role, created_at, password_hash FROM users WHERE email = $1', [email]
    )

    return user.rows[0] || null
}

export async function createUser(email: string, passwordHash: string): Promise<User> {
    const user = await pool.query<DBUser>(
        'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email, role, created_at', [email, passwordHash]
    )

    return user.rows[0]
}