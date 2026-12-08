import { Router } from "express";
import { registerUser, loginUser } from "../services/auth.service";


export const authRouter = Router()



authRouter.post('/register', async(req, res, next) => {
    try{

        const {email, password} = req.body;

        await registerUser(email, password);
        res.status(201).json(
            {
                success: true,
                message: 'User registered successfully, please login in to continue'
            }
        )
    } catch (error) {
        next(error)
    }
})


authRouter.post('/login', async(req, res, next) => {
    try{

        const {email, password} = req.body

        const {accessToken} = await loginUser(email, password);
         
        res.status(200).json({
            success: true,
            accessToken,
            message: 'User logged in successfully'
        })

    } catch (error) {
        next(error)
    }
})