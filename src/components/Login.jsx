
import axios from 'axios'
import { useFormik } from 'formik'
import { Lock, Mail } from 'lucide-react'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as yup from "yup"

const Login = ({ setIsLoggedIn, isLoading, setIsLoading }) => {

  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: {
      email: "",
      password: ""
    },
    validationSchema: yup.object({
      email: yup
        .string()
        .required("email is required")
        .email("invalid email"),
      password: yup
        .string()
        .required("password is required")
        .min(6, "password must contain 6 character")
        .matches(/[A-Za-z]/, "password must contain atleast one letter")
        .matches(/[0-9]/, "password must contain atleast one number")
        .matches(/[^A-Za-z0-9]/, "password must contain atleast one symbol")
    }),

    onSubmit: async (values) => {
      setIsLoading(true)

      try {
        const response = await axios.post("/login", values)

        localStorage.setItem("token", response.data.token)

        setIsLoggedIn(true)

        toast.success(response.data.message)

        formik.resetForm()

        navigate("/home")

      } catch (error) {
        console.log("frontend error", error)
        toast.error(error?.response?.data?.message)
      } finally {
        setIsLoading(false)
      }
    }
  })

  if (isLoading) {
    return (
      <div>
        <p>logging in...</p>
      </div>
    )
  }

  return (
    <div className='login_container'>
      <div className='login_card'>
        <div className='login_header'>
          <h1>Welcome Back!</h1>
          <p>Login to your account</p>
        </div>

        <form className='login_form' onSubmit={formik.handleSubmit}>
          <div className='login_input_box'>
            <Mail className='login_input_icon' size={20} />

            {formik.touched.email && formik.errors.email && (
              <p className='error.message'>{formik.errors.email}</p>
            )}

            <input
              type='email'
              placeholder='Email Address'
              {...formik.getFieldProps("email")}
            />
          </div>

          <div className='login_input_box'>
            <Lock className='login_input_icon' size={20} />

            {formik.touched.password && formik.errors.password && (
              <p className='error.message'>{formik.errors.password}</p>
            )}

            <input
              type='password'
              placeholder='Password'
              {...formik.getFieldProps("password")}
            />
          </div>

          <div className='login_remember'>
            <p>Remember Me</p>
            <p>
              <Link to="/forgotpassword" className='forgot_password_link'>
                forgot password
              </Link>
            </p>
          </div>

          <button type='submit'>Login</button>
        </form>

        <p>or</p>

        <p>
          Don't have an account? <Link to="/" className='register_link'>Register</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
