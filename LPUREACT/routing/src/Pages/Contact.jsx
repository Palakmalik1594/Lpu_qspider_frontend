import React from 'react'
import { useNavigate } from 'react-router-dom'


const Contact = () => {
    let navigate=useNavigate()
        function handleClick(){
            navigate("/services")
        }
    
  return (
    <div>
        
        <h1>Contact page</h1>
        <button onClick={handleClick}>Go to services page</button>
    </div>
    
    
  )
}

export default Contact