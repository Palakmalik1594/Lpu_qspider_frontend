import React from 'react'
import Profile from './Profile'

const Navbar = () => {
    // let {username}=prop
  return (
    <div>
        <nav style={{border:"2px olid grey",display:"flex",justifyContent:"space-between",alignItems:"center",backgroundColor:"orange",color:"white"}}>
            <h1 style={{margin:"10px"}}> My Website</h1>
            {/* <Profile username={username}/> */}
            <Profile/>
        </nav>
    </div>
  )
}

export default Navbar