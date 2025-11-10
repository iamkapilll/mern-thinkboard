//1 backend/server.js
import express from 'express'
const app = express()
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'


import notesRoutes from './routes/notesRoutes.js'
import { connectDB } from './config/db.js'
import rateLimiter from './middleware/rateLimiter.js'



dotenv.config() // to access the variables from .env file

const PORT = process.env.PORT || 5001

const __dirname = path.resolve()


//middleware
app.use(express.json()) // to parse json data in request body,, this gives access to access req.body as eg(title, content etc)

//simple custom middleware to log incoming requests
// app.use((req,res,next)=>{
//     console.log('--- Incoming Request ----')
//     console.log(`Request Method: ${req.method} | Request URL: ${req.url}`)
//     next() // to pass control to next middleware or route handler

//Note: the CORS middleware should be placed before defining routes and rate limiter middleware
// })// Enable CORS for all routes and this will allow requests from frontend to backend server and avoid CORS errors

if (process.env.NODE_ENV !== "production") { // we did this cause we only have one domain : and that is localhost:5001 ,, but earlier we had two domain , one for the backend and one for the frontend so we had generated the cors error:
    app.use(
        cors({
            origin: "http://localhost:5173", // frontend origin
        }))
}



app.use(rateLimiter) //applying rate limiter middleware before sending the response that is below here: /api/notes  ... from //7 backend/src/middleware/rateLimiter.js



app.use('/api/notes', notesRoutes)


if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")));


    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html")) // so if the user tries to access some other routes other than the /api/notes, the user will get the "index file which is inside the frontend/dist folder",, this is only done when we are in production and deployed on render.com
    })
}

// app.use('/api/notes', rateLimiter, notesRoutes); //applying rate limiter middleware only to /api/notes route

// calling the function to connect to database, from db.js file
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`server started on port ${PORT}`)
    });
});

































// mongodb+srv://kapildevchaudhary067_db_user:<db_password>@cluster0.ydy6urg.mongodb.net/?appName=Cluster0


// password:uRsxJI212b9rgDNK