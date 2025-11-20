import React from 'react'
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom'
import LogIn from '../components/authentication/logIn/LogIn'
import Registration from '../components/authentication/registration/Registration'
import Header from '../layout/header/Header'
import Allblogs from '../components/Blogs/allblog/Allblogs'
import BlogDetails from '../components/Blogs/blogDetails/BlogDetails'
const Routing = () => {
  return (
    <div>
        <Router future={{
        v7_relativeSplatPath: true,
        v7_startTransition: true,
      }}>
            <Header/>
            <Routes>
                <Route path='/' element={<LogIn/>}/>
                <Route path='/registration' element={<Registration/>}/>
                <Route path='/allBlog' element={<Allblogs/>}/>
                <Route path='/blogdetails/:blogid' element={<BlogDetails/>}/>
                <Route path='/login' element={<LogIn/>}/>

            </Routes>
        </Router>
    </div>
  )
}

export default Routing