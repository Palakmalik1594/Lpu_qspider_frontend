import React from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    let navigate = useNavigate()

    function handleClick() {
        navigate("/")   
    }
    return (
        <div>
            <h1>Login page</h1>
            <button onClick={handleClick}>Go to home page</button>
        </div>
    )
}

export default Login