//6 frontend/src/lib/axios.js
// form making use for url that is needed in different area of code for fetching , get, post etc... to make it easier
import axios from 'axios'

const api = axios.create({
    baseURL: "http://localhost:5001/api", // we do not need to type this everytime whenever we try to fetch api
});

export default api; 