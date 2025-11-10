//6 frontend/src/lib/axios.js
// form making use for url that is needed in different area of code for fetching , get, post etc... to make it easier
import axios from 'axios'

//in production, there is no localhost so we have to make this dynamic
const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:5001/api" : "/api";

const api = axios.create({
    baseURL: BASE_URL , // we do not need to type this everytime whenever we try to fetch api
});

export default api; 