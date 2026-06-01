import React from 'react'
import {useState} from "react"

function Myform(){
  let [name,setname]=useState("")
  let [email,setEmail]=useState("")
  let [error,SetError]=useState("")

  const handleSubmit=(e)=>{
    e.preventDefault()
    if(name==="" || email===""){
      SetError("fill all the fields")
      
    }else{
      SetError("")
      console.log(name,email);
      
    }
  }
  return (
    <div>
      <h1> My form</h1>
      <form onSubmit={handleSubmit}>
        
        <p style={{color: "red"}}>{error}</p>
        <input type="text" placeholder="Enter name" value={name} onChange={(e)=>setname(e.target.value)}/><br/><br/>
        <input type="email" placeholder="Enter email" value={email} onChange={(e)=>setEmail(e.target.value)}/><br/><br/>
        <button type="submit">Submit</button>
      </form>
      
    </div>
  )


}

export default Myform