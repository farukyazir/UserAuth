import axios from 'axios'
import { ArrowLeft, Badge, MailBadge, User, User2, UserRound } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

const Profile = () => {

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false)
        return;
      }
      try {
        const response = await axios.get("/profile",
          {
            headers: {
              authorization: `Bearer ${token}`
            }
          }
        )
        console.log("Full response:", response.data)
        setUser(response.data.user)

      } catch (error) {
        console.log("Error:", error.response?.data || error.message)
        toast.error(error?.response?.data?.message || "failed to fetch")

      } finally {
        setLoading(false)
      }
    }
    getProfile();
  }, [])

  if (loading) {
    return (
      <div className='profile_loading_container'>
        <div className='profile_loading_card'>
          <h2 className='profile_loading_title'>loading profile</h2>
          <p className='profile_loading_text'>please wait we load your profile</p>
        </div>
      </div>
    )
  }
//   if (!user) {
//   return (
//     <div className='profile_container'>
//       <h2>Unable to load profile</h2>
//       <Link to="/login">Please Login Again</Link>
//     </div>
//   )
// }

  return (
    <div className='profile_container'>
      <div className='profile_card'>

        <div className='profile_header'>
          <User className='profileuser_icon' size={30} />
          <h1 className='profile_title'>My Profile</h1>
        </div>

        <div className='profile_user_info'>
          <div className='profile_avator'>
            <UserRound className='userround' size={60} />
          </div>
          <h1 className='profile_username'>{user?.name}</h1>
        </div>

        <div className='profile_details'>

          <div className='profile_detail_item'>
            <User2 className='profile_detail_icon' />
            <p className='profile_detail_label'>name:</p>
            <p className='profile_detail_value'>{user?.name}</p>
          </div>

          <div className='profile_detail_item'>
            <MailBadge className='profile_detail_icon' />
            <p className='profile_detail_label'>Email:</p>
            <p className='profile_detail_value'>{user?.email}</p>
          </div>

          <div className='profile_detail_item'>
            <Badge className='profile_detail_icon' />
            <p className='profile_detail_label'>Role:</p>
            <p className='profile_detail_value'>{user?.role}</p>
          </div>

        </div>

        <div className='profile_back_container'>
          <ArrowLeft className='profile_back_icon' size={20}/>
          <Link to="/home" className='profile_back_link'>Back To Home</Link>
        </div>

      </div>
    </div>
  )
}

export default Profile