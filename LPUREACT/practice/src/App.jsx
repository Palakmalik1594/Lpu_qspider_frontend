import {useState} from "react"

function Form(){
const[name,setname]=useState("")
const[email,setemail]=useState("")
const[error,setError]=useState("")

const handleSubmit=(e)=>{
  e.preventDefault();
  if(email=="" || name==""){
    setError("This field is compulsory");
  }else{
    setError("");
    alert("Form successfull");
  }
}

return(
  <form onSubmit={handleSubmit}>

    <input type="text" value={name} onChange={(e)=>setname(e.target.value)} placeholder="Enter your name"/><p>{error}</p>
    <input type="email" value={email} onChange={(e)=>setemail(e.target.value)} placeholder="Enter email"/>
    <p>{error}</p>
    <button type="submit">Submit</button>
    </form>
)
}
export default Form;