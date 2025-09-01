import axios from "axios";

/* here I will put a reusable class to call my APIs, this way I dont need to change everything everytime */

/* with this code I can call the blogFetch instead of axios and just put the endpoint in the get "blogFetch.get("/posts")" */
const blogFetch = axios.create({
    /* by using a base url the api url is centralized here */
    baseURL: "https://jsonplaceholder.typicode.com",
    headers: {
        /* I can send data in this header, like an API Token */
        "Content-Type": "application/json",
    }

})

export default blogFetch