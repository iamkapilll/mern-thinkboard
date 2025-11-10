//7 backend/src/middleware/rateLimiter.js
import ratelimit from "../config/upstash.js";
const rateLimiter = async (req,res,next) =>{

    try {
        const {success} = await ratelimit.limit('my-limit-key') // you can use any unique key here, eg: user id, ip address etc. for now we don't have user auth so we will use string 'my-limit-key'

        if(!success){
            return res.status(429).json({message: "Too many requests, please try again later."})
        }
        next(); // pass control to next middleware or route handler
    } catch (error) {
        console.log("Rate limiter error:", error)
        next(error); // in case of error pass the error to next middleware
    }

}

export default rateLimiter;


//so in this line: const {success} = await ratelimit.limit('my-limit-key',,,,
//if we had implemented with user auth then we could have used userid, and if there was so many users making requests then each user would have their own rate limit tracked separately, 
// like if there is jane and john both making requests then jane's requests would be tracked separately from john's requests based on their userids.,,, lets say jane made 10 requests in 20 seconds then she would get rate limited but john could still make his own 10 requests in that same 20 seconds without being affected by jane's requests.