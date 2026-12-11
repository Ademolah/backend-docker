import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError";
import { verifyAccessToken } from "../lib/jwt";


export function authenticate(req: Request, res: Response, next: NextFunction): void {
     const authHeaders = req.headers.authorization

     if(!authHeaders?.startsWith('Bearer ')) {
        next(new AppError(401, 'Access token is required'))
        return
     }

     const token = authHeaders.split(' ')[1]
     req.user = verifyAccessToken(token)

     next()
}