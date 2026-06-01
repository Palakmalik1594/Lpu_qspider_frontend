import React from 'react'
import { useNavigate } from 'react-router-dom'


const Home = () => {
    let navigate=useNavigate()
        function handleClick(){
            navigate("/contact")
        }
    
  return (
    <div>
        
        <h1>Home page</h1>
        <button onClick={handleClick}>Go to contact page</button>
    </div>
    
    
  )
}

export default Home