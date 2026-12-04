import {Request, Response, NextFunction} from 'express'
import { logger } from '../lib/logger'

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction): void {
    logger.error({err}, 'Unhandled error occured')

    res.status(500).json({
        success: false,
        message: 'Internal Server Error'
    })

    next(err)
} 