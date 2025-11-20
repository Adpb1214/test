import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { end_points } from "../../api/Api";
import { axiosInstance } from "../../api/axiosInstance";

const detailsApi = end_points.BlogDetails;

export const getBlogDetails = createAsyncThunk("blogDetails/getBlogDetails", async (id) => {
  const res = await axiosInstance.get(`${detailsApi}/${id}`);
  console.log("details", res);
  return res.data;
});

const initialState = {
  isLoading: true,
  data: [],
  error: null,
};
const BlogDetailsSlice = createSlice({
  name: "blogDetails",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(getBlogDetails.pending, (state,action) => {
        console.log("pending",state,action)
      state.isLoading = true;
    });
    builder.addCase(getBlogDetails.fulfilled, (state,action) => {
        console.log("fullfilled",state,action.payload)

      state.isLoading = false;
      state.data=action.payload
    });
    builder.addCase(getBlogDetails.rejected, (state,action) => {
        console.log("rejected",state,action)

      state.isLoading = false;
      state.error=action.error.message
    });
  },
});

export default BlogDetailsSlice.reducer;
