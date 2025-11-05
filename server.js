import express from 'express'
import dotenv from 'dotenv'
import authRoutes from './routes/route.auth.js'
//import adminRoutes from "./routes/route.admin.js";


dotenv.config()

const app = express()
app.use(express.json())

app.use('/api/v1/auth', authRoutes)
//app.use("/api/admin", adminRoutes);
app.listen(5000, () => console.log('🚀 Server running on port 5000'))

