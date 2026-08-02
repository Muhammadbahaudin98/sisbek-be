import express from 'express'
import { createUser, login, logout } from '../controller/auth.controller.js'
import { protectedRoute } from '../middleware/auth.middleware.js'

const authRouter = express.Router()

authRouter.post('/register', protectedRoute, createUser)
authRouter.post('/login', login)
authRouter.post('/logout', protectedRoute, logout)

export default authRouter