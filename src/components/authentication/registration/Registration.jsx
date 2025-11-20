import React, { useState } from "react";
import { useForm } from "react-hook-form";
import TextField from "@mui/material/TextField";
import { Box, Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { postReg } from "../../../redux/toolkit/AuthSlice";
import { useNavigate } from "react-router-dom";

const Registration = () => {
  const [imgState, setImgState] = useState([]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { isLoading, Userdata, error } = useSelector(
    (state) => state.authStore
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submitHandler = (data) => {
    console.log("submitted value", data);

    let formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("mobile", data.phone);
    formData.append("password", data.password);
    formData.append("photo", data.photo[0]);
    dispatch(postReg(formData));
    navigate("/login");
  };
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        padding: "80px 0",
      }}
    >
      <form
        style={{ width: "60%", display: "flex", flexDirection: "column" }}
        onSubmit={handleSubmit(submitHandler)}
      >
        <TextField
          name="name"
          id="name"
          label="name"
          variant="standard"
          type="text"
          sx={{ marginBottom: "15px" }}
          {...register("name", { required: "Field is required" })}
        />
        <TextField
          name="email"
          id="email"
          label="email"
          variant="standard"
          type="email"
          sx={{ marginBottom: "15px" }}
          {...register("email", { required: "Field is required" })}
        />
        <TextField
          name="mobile"
          id="phone"
          label="phone"
          variant="standard"
          type="text"
          sx={{ marginBottom: "15px" }}
          {...register("mobile", { required: "Field is required" })}
        />
        <TextField
          name="password"
          id="password"
          label="password"
          variant="standard"
          type="password"
          sx={{ marginBottom: "15px" }}
          {...register("password", { required: "Field is required" })}
        />
        <TextField
          name="photo"
          id="photo"
          label="photo"
          variant="standard"
          type="file"
          sx={{ marginBottom: "15px" }}
          {...register("photo", { required: "Field is required" })}
          inputProps={{ accept: "image/*" }}
        />
        <Button type="submit" variant="outlined">
          Submit
        </Button>
      </form>
    </Box>
  );
};

export default Registration;
