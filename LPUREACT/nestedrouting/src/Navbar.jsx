import React from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
    <div style={{backgroundColor: "black",padding:"20px",display:"flex",gap:"20px"}}>
        <Link to="/" style={linkstyles}>Home</Link>
        <Link to="/about" style={linkstyles}>About</Link>
        <Link to="/contact" style={linkstyles}>Contact</Link>
        <Link to="/dashboard" style={linkstyles}>Dashboard</Link>
    </div>
  )
}
export default Navbar
let linkstyles={
    color:"white",
    textDecoration:"none"
}