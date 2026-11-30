import React from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import Home from './components/Home'
import ForgotPassword from './components/ForgotPassword'
import ResetPassword from './components/ResetPassword'
const router = createBrowserRouter([
  {
    path:"/",
    element:<Register></Register>
  },
  {
    path:"/login",
    element:<Login/>
  },
  {
    path:"/home",
    element:<Home/>
  },
  {
    path:"/forgotpassword",
    element:<ForgotPassword/>
  },
  {
    path:"/resetpassword/:token",
    element:<ResetPassword/>
  }
  ])
const App = () => {
  return (
    <div>
      <RouterProvider router={router}/>

      
    </div>
  )
}

export default App



