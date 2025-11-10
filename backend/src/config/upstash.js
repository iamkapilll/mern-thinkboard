//6 backend/src/config/upstash.js
import { Ratelimit } from '@upstash/ratelimit' // import the Ratelimit class
import { Redis } from '@upstash/redis' // import the Redis class

import dotenv from 'dotenv'
dotenv.config() // to access the variables from .env file

//create a ratelimiter that allows 10 requests per 20 seconds
const ratelimit = new Ratelimit({
    redis: Redis.fromEnv(), // use the UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN from environment variables
    limiter: Ratelimit.slidingWindow(10, '20 s'), // 10 requests per 20 seconds

});

export default ratelimit;