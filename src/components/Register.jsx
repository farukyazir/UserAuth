import axios from 'axios'
import { useFormik } from 'formik'
import { Lock, LogInIcon, Mail, User } from 'lucide-react'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as yup from "yup"

const Register = () => {
  const[isLoading,setIsLoading]=useState(false)
  const navigate = useNavigate()
  const formik = useFormik({
  initialValues:{
    name:"",
    email:"",
    password:"",
    confirmpassword:""
  },
  validationSchema:yup.object({
    email:yup
    .string()
    .required("Email is Required")
    .email("Invalid Email"),
    password:yup
    .string()
    .required("Password is Required")
    .min(6,"password must contain 6 character")
    .matches(/[A-Za-z]/,"password must contain atleast one letter")
    .matches(/[0-9]/,"password must contain atleast one number")
    .matches(/[^A-Za-z0-9]/,"password must contain atleast one symbol"),
    confirmpassword:yup
    .string()
    .required("password is required")
    .oneOf([yup.ref("password")],"password does not match")
  }),
  onSubmit:async(values)=>{
    setIsLoading(true)
    try {
      const response = await axios.post("/register",values)
      console.log(response.data.message)
      toast.success(response.data.message)
      formik.resetForm()
      navigate("/home")
      
    } catch (error) {
      console.log("frontend error"||response.data.message)
      toast.error(error?.response?.data?.message)
    }finally{
      setIsLoading(false)
    }
  }
})

if(isLoading){
  return(
    <div>
      <p>signing in ....</p>
      <p>please wait</p>
    </div>
  )
  
}
  return (
    <div className='register_container'>

      <div className='register_card'>

        <div className='register_header'>
          <h1>Create Account</h1>
          <p>create your own account</p>
        </div>

        <form className='register_input_container' onSubmit={formik.handleSubmit}>
          <div className="register_input_box">
            <User className="input_icon" size={20} />
            <input type='text' placeholder='Full Name'  {...formik.getFieldProps("name")} />
          </div>

          <div className="register_input_box">
            <Mail className='input_icon' size={20} />
            {formik.touched.email && formik.errors.email &&(
              <p className='errors_message'>{formik.errors.email}</p>
            )}
            <input type='email' placeholder='Email Address' {...formik.getFieldProps("email")}/>
          </div>

          <div className="register_input_box">
            <Lock className='input_icon' size={20} />
            {formik.touched.password && formik.errors.password &&(
              <p className='error_message'>{formik.errors.password}</p>
            )}
            <input type='password' placeholder='Password' {...formik.getFieldProps("password")} />
          </div>

          <div className="register_input_box">
            <Lock className='input_icon' size={20} />
            {formik.touched.confirmpassword && formik.errors.confirmpassword&&(
              <p className='error_message'>{formik.errors.confirmpassword}</p>
            )}
            <input type='password' placeholder='Confirm Password' {...formik.getFieldProps("confirmpassword")} />
          </div>

          <div className="register_input_box">
            <LogInIcon size={20} className="register_icon" />
            <button type='submit'>Register</button>
          </div>
        </form>

        <p>
          Already have an account? <Link to="/login" className='login_link'>Login</Link>
        </p>

      </div>

    </div>
  )
}

export default Register