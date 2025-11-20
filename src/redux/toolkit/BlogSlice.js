import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { end_points } from "../../api/Api";
import { axiosInstance } from "../../api/axiosInstance";



let blog_api = end_points.allBlog

export const getBlogs = createAsyncThunk("blogs/getBlogs",
    async()=>{
        const res = await axiosInstance.get(blog_api)
        console.log("all blogs", res);
        return res?.data
        
    }
)

const initialValue = {
    isLoading: true,
    userData: [],
    error: null 
}

const BlogSlice = createSlice({
    name:"blogs",
    initialState:initialValue,
    extraReducers:(builder)=>{
        
        builder.addCase(getBlogs.pending,(state,action)=>{
            state.isLoading = true
        })
        builder.addCase(getBlogs.fulfilled,(state,action)=>{
            state.isLoading = false
            state.userData = action.payload
            state.error = null
        })
        builder.addCase(getBlogs.rejected,(state,action)=>{
            state.isLoading = false
            state.userData = null
            state.error = action.error.message
        })
    }
})

export default BlogSlice.reducer