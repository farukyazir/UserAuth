import axios from 'axios'
import { useFormik } from 'formik'
import { ArrowLeft, Mail, Send } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as yup from "yup"
const ForgotPassword = () => {
  const [isLoading,setIsLoading]=useState(false)
  const formik = useFormik({
    initialValues:{
      email:""
    },
    validationSchema:yup.object({
      email:yup
      .string()
      .required("Email is Required")
      .email("Invalid Email")
    }),
    onSubmit:async(values)=>{
      setIsLoading(true)
      try {
        const response = await axios.post("/forgot",values)
        toast.success(response.data.message)
        setIsLoading(false)
      } catch (error) {
        toast.error(error?.response?.data?.message || "request failed")
      }finally{
        setIsLoading(false)
      }
    }
  })

if(isLoading){
  return(
    <div>
      <p>Verifying your link</p>
    </div>
  )
}
  return (
    
    <div className='forgotpass_container'>
      <div className='forgotpass_card'>
        <form className='forgotpass_form' onSubmit={formik.handleSubmit}>
          <h1>Forgot Password</h1>
          <p>Enter your email We'll send you a reset link</p>
          <div className='forgotpass_inputbox'>
            <Mail className='forgotpass_mail_icon' size={20}/>
            <input className="forgotpass_input" type='email' placeholder='Enter your Email'  {...formik.getFieldProps("email")}></input>
          </div>
          <div className='forgot_button_container'>
            <Send className='send_icon' size={20}/>
            <button type='submit' className='forgotpass_submit_button'>Send Reset Link</button>
          </div>
        </form>
        <div className='back_button_container'>
          <ArrowLeft className='back_icon' size={20}/>
          <Link to="/login" className='back_button'>Back to Login</Link>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword

