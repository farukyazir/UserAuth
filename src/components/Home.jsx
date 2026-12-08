
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Home = ({ isLoggedIn, setIsLoggedIn }) => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("token")
    setIsLoggedIn(false)
    navigate("/login")
    toast.success("Logged out successfully")
  }

  return (
    <div>
      <div className='navbar_container'>
        <navbar>
          <div>
            <h1>LoGo</h1>
          </div>

          <div className='navlinks'>
            {
              isLoggedIn ? (
                <>
                  <Link to="/home">Home</Link>
                  <Link to="/login" onClick={handleLogout}>Logout</Link>
                  <Link to="/profile">Profile</Link>
                </>
              ) : (
                <>
                  <Link to="/login">Login</Link>
                  <Link to="/">Register</Link>
                </>
              )
            }
          </div>
        </navbar>

        <h1 className='welcome_msg'>WelCome To Our WebPage</h1>
      </div>
    </div>
  )
}
export default Home
