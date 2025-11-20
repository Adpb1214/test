import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { end_points } from "../../api/Api";
import { axiosInstance } from "../../api/axiosInstance";


const reg_api = end_points.register
const login_api = end_points.login


export const postReg = createAsyncThunk("registration/postReg",
    async(data)=>{
        const res = await axiosInstance.post(reg_api,data)
        console.log("registration",res);
        return res?.data
    }
)

export const postLogin = createAsyncThunk("login/postLogin",
    async(data)=>{
        const res = await axiosInstance.post(login_api,data)
        console.log(("login",res));
        window.sessionStorage.setItem("token",res.data.token)
        
        return res?.data
    }
)

const initialValue = {
    isLoading : true,
    Userdata : [],
    error : null
}

const AuthSlice = createSlice({
    name:"auth",
    initialState:initialValue,
    extraReducers:(builder)=>{

        builder.addCase(postReg.pending, (state,action)=>{
            console.log("action for registraion pending", action);
            state.isLoading = true
        })
        builder.addCase(postReg.fulfilled, (state,action)=>{
            console.log("action for registraion fulfilled", action);
            state.isLoading = false
            state.Userdata = action.payload
            state.error = null
        })
        builder.addCase(postReg.rejected, (state,action)=>{
            console.log("action for registraion rejected", action);
            state.isLoading = false
            state.Userdata = null
            state.error = action.error.message
        })

        builder.addCase(postLogin.pending, (state,action)=>{
            console.log("action for login pending", action);
            state.isLoading = true
        })
        builder.addCase(postLogin.fulfilled, (state,action)=>{
            console.log("action for login fulfilled", action);
            state.isLoading = false
            state.Userdata = action.payload
            state.error = null
        })
        builder.addCase(postLogin.rejected, (state,action)=>{
            console.log("action for login rejected", action);
            state.isLoading = false
            state.Userdata = null
            state.error = action.error.message
        })
    }
})

export default AuthSlice.reducer