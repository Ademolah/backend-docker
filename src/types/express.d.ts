import { AccessTokenPayload } from "./user";



declare global {
    namespace Express {
        interface Request {
            user?: AccessTokenPayload
    }
 }
}

export {};