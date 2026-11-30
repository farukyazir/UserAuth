import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      <div className='navbar_container'>
        <navbar>
          <div>
            <h1>LoGo</h1>
          </div>
          <div className='navlinks'>
            <p>Home</p>
            <p>Profile</p>
            <p><Link to="/login" className='logout_link'>Logout</Link></p>
          </div>
        </navbar>
        <h1 className='welcome_msg'>WelCome To Our WebPage</h1>
      </div>
    </div>
  )
}

export default Home
