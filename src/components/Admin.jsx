import axios from 'axios'
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Admin = () => {
    const navigate = useNavigate()

    const [loading, setLoading]=useState(true)
    const[activePage,setActivePage]=useState("Dashboard")
    const menuItems = [
        "Dashboard",
        "Users",
        "Reports",
        "settings"
    ]
    useEffect(()=>{
        const verifyAdmin = async ()=>{
            const token = localStorage.getItem("token")
            if(!token){
                navigate("/login",{replace:true})
                return;
            }
            try {
                await axios.get("/verifyadmin",{
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                })
            } catch (error) {
                toast.error(
                    error.response?.data?.message||"unable to verify admin access"
                )
                if(error?.response?.status === 401){
                    localStorage.removeItem("token")
                    navigate("/login",{replace:true})
                }else{
                    navigate("/",{replace:true})
                }
            }finally{
                setLoading(false);
            }
        }
        verifyAdmin()
    },[navigate])
    if(loading){
        return (
            <div>
                <h2>verifying admin access...</h2>
            </div>
        )
    }
  return (
    <div>
      
    </div>
  )
}

export default Admin
