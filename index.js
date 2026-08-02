import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import authRouter from './routes/auth.route.js'
import academicYearRouter from './routes/academicYear.route.js'

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())
app.use(cors())

app.use('/api/auth', authRouter)
app.use('/api/academic', academicYearRouter)

app.listen(port, () => {
  console.log(`Server up and running at port ${port}...`)
})