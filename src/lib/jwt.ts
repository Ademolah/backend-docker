import { env } from "../config/env";
import { AppError } from "../errors/AppError";
import { AccessTokenPayload } from "../types/user";
import  jwt,{  SignOptions } from "jsonwebtoken";



export function generateAccessToken(payload: AccessTokenPayload): string {
    const options: SignOptions ={
        expiresIn: env.expires_in as SignOptions['expiresIn']
    }

    return jwt.sign(payload, env.jwtSecret, options)
}

export function verifyAccessToken(token: string): AccessTokenPayload {
    try {
        return jwt.verify(token, env.jwtSecret) as AccessTokenPayload
        
    } catch (error) {
        throw new AppError(401, 'Invalid or expired access token')
    }
}