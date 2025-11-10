//1 backend/server.js
import express from 'express'
const app = express()
import cors from 'cors'
import dotenv from 'dotenv'


import notesRoutes from './routes/notesRoutes.js'
import { connectDB } from './config/db.js'
import rateLimiter from './middleware/rateLimiter.js'



dotenv.config() // to access the variables from .env file

const PORT = process.env.PORT || 5001


//middleware
app.use(express.json()) // to parse json data in request body,, this gives access to access req.body as eg(title, content etc)

//simple custom middleware to log incoming requests
// app.use((req,res,next)=>{
//     console.log('--- Incoming Request ----')
//     console.log(`Request Method: ${req.method} | Request URL: ${req.url}`)
//     next() // to pass control to next middleware or route handler

//Note: the CORS middleware should be placed before defining routes and rate limiter middleware
// })// Enable CORS for all routes and this will allow requests from frontend to backend server and avoid CORS errors
app.use(
    cors({
        origin: "http://localhost:5173", // frontend origin
    })) 



app.use(rateLimiter) //applying rate limiter middleware before sending the response that is below here: /api/notes  ... from //7 backend/src/middleware/rateLimiter.js



app.use('/api/notes', notesRoutes)

// app.use('/api/notes', rateLimiter, notesRoutes); //applying rate limiter middleware only to /api/notes route

// calling the function to connect to database, from db.js file
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`server started on port ${PORT}`)
    });
});

































// mongodb+srv://kapildevchaudhary067_db_user:<db_password>@cluster0.ydy6urg.mongodb.net/?appName=Cluster0


// password:uRsxJI212b9rgDNK