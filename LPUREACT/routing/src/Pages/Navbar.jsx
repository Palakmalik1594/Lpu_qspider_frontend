import React from 'react'
import {NavLink} from "react-router-dom"

const Navbar = () => {
  return (
    <div style={{backgroundColor: "black",padding:"14px",display:"flex",gap:"20px"}}>
    <NavLink to="/" style={Navlinkstyles}>HOME</NavLink>.    
    {/* {{color:"white",textDecoration:"none"}} */}
    <NavLink to="/about" style={Navlinkstyles}>ABOUT</NavLink>
    <NavLink to="/contact" style={Navlinkstyles}>CONTACT</NavLink>
    <NavLink to="/services" style={Navlinkstyles}>SERVICES</NavLink>
    <NavLink to="/login" style={Navlinkstyles}>LOGIN</NavLink>
    

    </div>
  )
}

export default Navbar
let Navlinkstyles=({isActive})=>({color:isActive?"yellow":"white",
    textDecoration:"none"
})