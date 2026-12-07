import {Request, Response, NextFunction} from 'express'
import { logger } from '../lib/logger'
import { AppError } from '../errors/AppError'

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction): void {

    if(err instanceof AppError){
        res.status(err.statusCode).json({
            success: false,
            message: err.message
        });

        return
       
    }

    logger.error({err}, 'Unhandled error occured')

    res.status(500).json({
        success: false,
        message: 'Internal Server Error'
    })

    next(err)
} 