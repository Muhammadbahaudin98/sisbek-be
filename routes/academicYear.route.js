import express from 'express'
import { protectedRoute } from '../middleware/auth.middleware.js'
import { createAcademicYear, editAcademicYear } from '../controller/academicYear.controller.js'


const academicYearRouter = express.Router()

academicYearRouter.post('/create', protectedRoute, createAcademicYear)
academicYearRouter.put('/edit/:id', protectedRoute, editAcademicYear)


export default academicYearRouter