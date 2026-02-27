import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import noteRoutes from './routes/note.route.js'

const app = express()
dotenv.config()
const port = process.env.PORT || 4002

try {
  await mongoose.connect(process.env.MONGO_URL)
  console.log('MongoDB connected')
} catch (error) {
  console.log(error)
}

// Middleware
import cors from 'cors'
app.use(cors())
app.use(express.json())

//Routing code 
app.use("/api/v1/notes", noteRoutes)


app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})
