import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError";

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {

    if(req.user?.role !== 'admin') {
        next(new AppError(401, 'Not authorized'));
        return;
    }

    next()
}
