import { configureStore } from "@reduxjs/toolkit";
import Authslice from '../toolkit/AuthSlice'
import Blogslice from '../toolkit/BlogSlice'
import blogDetailsSlice from '../toolkit/BlogDetailsSlice'
const Store = configureStore({
    reducer:{
        authStore: Authslice,
        blogStore: Blogslice,
        blogDetailsStore:blogDetailsSlice
    }
})

export default Store