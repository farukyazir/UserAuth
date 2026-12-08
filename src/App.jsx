
import React, { useEffect, useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import Home from './components/Home'
import ForgotPassword from './components/ForgotPassword'
import ResetPassword from './components/ResetPassword'
import axios from 'axios'
import Profile from './components/Profile'
import ProtectedRoute from './components/ProtectedRoute'
import PublicRoute from './components/PublicRoute'

const App = () => {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const verifytoken = async () => {
      const token = localStorage.getItem("token")

      if (!token) {
        setIsCheckingAuth(false)
        return
      }

      try {
        await axios.get("/verifytoken", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        setIsLoggedIn(true)

      } catch (error) {
        localStorage.removeItem("token")
        setIsLoggedIn(false)

      } finally {
        setIsCheckingAuth(false)
      }
    }

    verifytoken()
  }, [])

  const router = createBrowserRouter([
    {
      path: "/",
      element: <PublicRoute isLoggedIn={isLoggedIn}>
        <Register/>
      </PublicRoute>
    },
    {
      path: "/login",
      element: (
        <PublicRoute isLoggedIn={isLoggedIn}  >
          <Login setIsLoggedIn={setIsLoggedIn} isLoading={isLoading} setIsLoading={setIsLoading}/>
        </PublicRoute>

      )
    },
    {
      path: "/home",
      element: (
        <Home
          isLoggedIn={isLoggedIn}
          setIsLoggedIn={setIsLoggedIn}
        />
      )
    },
    {
      path: "/forgotpassword",
      element: <PublicRoute isLoggedIn={isLoggedIn}>
        <ForgotPassword/>
      </PublicRoute>
    },
    {
      path: "/resetpassword/:token",
      element: <PublicRoute isLoggedIn={isLoggedIn}>
        <ResetPassword/>
      </PublicRoute>
    },
    {
      path:"/profile",
      element:
      <ProtectedRoute isLoggedIn={isLoggedIn} >
        <Profile/>
      </ProtectedRoute>
    }
  ])

  if (isCheckingAuth) {
    return <p>Checking login...</p>
  }

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
