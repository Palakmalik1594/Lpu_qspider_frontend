import React from 'react'
import { useNavigate } from 'react-router-dom'

const Services = () => {
    let navigate = useNavigate()

    function handleClick() {
        navigate("/login")
    }

    return (
        <div>
            <h1>Services page</h1>
            <button onClick={handleClick}>Go to login page</button>
        </div>
    )
}

export default Services