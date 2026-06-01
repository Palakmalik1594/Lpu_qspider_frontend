import React from 'react'
import {Outlet,Link} from "react-router-dom"
import Users from './Users'
import Courses from './Courses'

const Dashboard = () => {
  return (
    <div style={{display:"flex",gap:"20px",padding:"20px"}}>
        <div style={{display:"flex",flexDirection:"column",backgroundColor:"black",padding:"20px",gap:"14px"}}>
            <Link style={{color:"white"}} to="users">Users</Link>
            <Link style={{color:"white"}} to="courses">Courses</Link>
        </div>
        <div style={{background:"purple",color:"white",padding:"20px"}}>
            <Outlet/>
        </div>
    </div>
  )
}

export default Dashboard