import { Box, Button, TextField } from '@mui/material'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { postLogin } from '../../../redux/toolkit/AuthSlice'
import { useNavigate } from 'react-router-dom'

const LogIn = () => {
  const { isLoading, Userdata, error } = useSelector(state => state.authStore)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm()
  const submitHandler = (data) => {
    console.log(data)
    let formdata = {
      email: data.email,
      password: data.password
    }
    dispatch(postLogin(formdata))
    navigate("/allBlog")
  }

  return (
    <Box sx={{ width:"100%", display:"flex", justifyContent:"center", padding:"80px 0"}}>
      <form onSubmit={handleSubmit(submitHandler)} style={{ width:"60%", display:"flex", flexDirection:"column"}}>
        <TextField name="email" id="email" label="email" variant="standard" type="email" sx={{ marginBottom: "15px" }} {...register('email', { required: "Field is required" })} /> <br />
        <TextField name="password" id="password" label="password" variant="standard" type="password" sx={{ marginBottom: "15px" }} {...register('password', { required: "Field is required" })} /> <br />
        <Button type='submit' variant="outlined">submit</Button>
      </form>
    </Box>
  )
}

export default LogIn
