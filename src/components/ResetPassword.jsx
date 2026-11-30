import axios from "axios";
import { useFormik } from "formik";
import { ArrowLeft, Lock, RefreshCw } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import * as yup from "yup";

const ResetPassword = () => {
  const navigate = useNavigate()
  const {token} = useParams();
  const [isValidToken, setIsValidToken] = useState(false);

  useEffect(() => {
    const verifyToken = async () => {
      try {
        await axios.get("/verifytoken", {
          headers: {
            authorization: `Bearer ${token}`,
          },
        });
        setIsValidToken(true);
      } catch (error) {
        return toast.error(error?.response?.data?.message);
      }
    };
    verifyToken();
  }, [token]);
  const formik = useFormik({
    initialValues: {
      newpassword: "",
      confirmpassword: "",
    },
    validationSchema: yup.object({
      newpassword:yup
        .string()
        .required("Password is Required")
        .min(6, "password must contain 6 character")
        .matches(/[A-Za-z]/, "password must contain atleast one letter")
        .matches(/[0-9]/, "password must contain atleast one number")
        .matches(/[^A-Za-z0-9]/, "password must contain atleast one symbol"),
      confirmpassword: yup
        .string()
        .required("password is required")
        .oneOf([yup.ref("newpassword")], "password does not match"),
    }),
    onSubmit: async (values) => {
      try {
        const response = await axios.put(
          "/changepassword",
          { newpassword: values.newpassword },
          {
            headers: {
              authorization: `Bearer ${token}`,
            },
          }
        );
        
        toast.success(response.data.message);
        navigate("/login")

      } catch (error) {
        toast.error(error?.response?.data?.message || "server failed");
      }
    },
  });
  if (!isValidToken) {

    return <p>token invalid or expires</p>;
  }
  return (
    <div className="resetpass_container">
      <div className="resetpass_card">
        <div className="resetpass_header">
          <h1 className="resetpass_title">Reset Password</h1>
          <p className="resetpass_description">Enter your new password below</p>
        </div>

        <form onSubmit={formik.handleSubmit}>
          <div className="resetpass_input_box">
            <Lock className="resetpass_lock_icon" size={15} />
            <input
              className="resetpass_input"
              type="password"
              placeholder="New Password"
              {...formik.getFieldProps("newpassword")}
            />
            {formik.touched.newpassword && formik.errors.newpassword && (
              <p className="error.message">{formik.errors.newpassword}</p>
            )}
          </div>

          <div className="resetpass_input_box">
            <Lock className="resetpass_lock_icon" size={15} />
            <input
              className="resetpass_confirm_input"
              type="password"
              placeholder="Confirm Password"
              {...formik.getFieldProps("confirmpassword")}
            />
            {formik.touched.confirmpassword &&
              formik.errors.confirmpassword && (
                <p className="error.message">
                  {formik.errors.confirmpassword}
                </p>
              )}
          </div>

          <div className="resetpass_btn_box">
            <button className="resetpass_submit_btn" type="submit">
              <RefreshCw className="resetpass_refresh_icon" size={15} />
              Reset Password
            </button>
          </div>
        </form>

        <div className="resetpass_back_box">
          <ArrowLeft className="resetpass_back_icon" size={15} />
          <Link className="resetpass_back_link" to="/login">
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
