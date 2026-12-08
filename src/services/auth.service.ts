import { AppError } from "../errors/AppError";
import { findUserByEmail, createUser, findUserByEmailWithPassword} from '../repositories/user.repository'
import bcrypt from 'bcryptjs'
import { generateAccessToken } from "../lib/jwt";


export async function registerUser(email: string, password: string): Promise<void> {
     if(!email || !password){
        throw new AppError(400, 'Email and password are required')
     }

     if(password.length < 6) {
        throw new AppError(400, 'Password must be at least 6 characters long')
     }

     const normalizedEmail = email.toLocaleLowerCase().trim()

     const existingUser = await findUserByEmail(normalizedEmail)

      if(existingUser){
        throw new AppError(400, 'User with this email already exists')
      }

     const passwordHash = await bcrypt.hash(password, 10)

     await createUser(normalizedEmail, passwordHash)
}

export async function loginUser(email: string, password: string): Promise<{accessToken: string}> {
      if(!email || !password) {
         throw new AppError(400, 'Email and password are required')
      }

      const normalizedEmail = email.toLocaleLowerCase().trim()

      const user = await findUserByEmailWithPassword(normalizedEmail)

      if(!user)
      {
         throw new AppError(401, 'Invalid email or password')
      }

      const isMatch = await bcrypt.compare(password, user.password_hash || '')

      if(!isMatch) {
         throw new AppError(401, 'Invalid email or password')
      }

      const accessToken = generateAccessToken({
         userId: user.id,
         email: user.email,
         role: user.role
      })

      return {accessToken}

}