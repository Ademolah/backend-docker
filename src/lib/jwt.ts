import { env } from "../config/env";
import { AccessTokenPayload } from "../types/user";
import  jwt,{  SignOptions } from "jsonwebtoken";



export function generateAccessToken(payload: AccessTokenPayload): string {
    const options: SignOptions ={
        expiresIn: env.expires_in as SignOptions['expiresIn']
    }

    return jwt.sign(payload, env.jwtSecret, options)
}