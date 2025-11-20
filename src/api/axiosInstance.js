import axios from "axios";
import { base_url } from "./Api";

export const axiosInstance = axios.create({
    baseURL: base_url
})

axiosInstance.interceptors.request.use(
    async function (config) {
        const token = sessionStorage.getItem("token") || localStorage.getItem("token");
        // console.log("token request",token);
        if(token){
            config.headers["x-access-token"] = token
            // config.headers.Authorization=token
            // config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    
    function(err){
        return Promise.reject(err)
    }
    
)

export const fetchBlogPic = (photo) => {
    if (photo?.data && photo?.contentType) {
        return `data:${photo.contentType};base64,${photo.data}`;
    }
    // Fallback to a default image if photo is not provided
    // return "/path/to/default-image.jpg";
};
// export const fetchComments = (cmnt)=>{
//     return base_url+`comment/${cmnt}`
// }