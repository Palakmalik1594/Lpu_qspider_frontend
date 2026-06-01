// import React, { useState } from 'react'
// const Appintegrate = () => {
//   let [name,setName] = useState("")
//   let [email,setEmail] = useState("")
//   let [password,setPassword] = useState("")
//   let [nameError,setNameerror]=useState("")
//   let [emailError,setEmailerror]=useState("")
//   let [passwordError,setpasswordError]=useState("")
//   function handleName(e){
//     // setName(e.target.value)
//     let value=e.target.value
//     setName(value)
//     if(value===""){
//       setNameerror("Name is required")
//     }else{
//       setNameerror("")

//     }
    
//   }
//   function handleEmail(e){
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     let value=e.target.value
//     // setEmail(e.target.value)
//     setEmail(value);
//     if(!emailRegex.test(value)){
//       setEmailerror("Email is invalid")

//     }else{
//       setEmailerror("")
      

//     }
    
//   }
//   function handlePassword(e){
//     let value=e.target.value
//     // setPassword(e.target.value)
//     setPassword(value)
//     if(value.length<6){
//       setpasswordError("Password must be greater than 6 characters")
//     }else{
//       setpasswordError("")
//     }
    
//   }
// function handleSubmit(e){
//     e.preventDefault()
// //     if(name===""){
// //       setNameerror("Name is required")
// //     }
// //     if(!email.includes("@")){
// //       setEmailerror("Email is invalid")

// //     }if(password.length<6){
// //       setpasswordError("Password must be greater than 6 characters")
// //     }
// }

//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input type="text" placeholder='Enter your name' value={name} onChange={handleName}/><br/><p style={{color:"red"}}>{nameError}</p><br/>
//         <input type="text" placeholder='Enter your email' value={email} onChange={handleEmail}/><br/><p style={{color:"red"}}>{emailError}</p><br/>
//         <input type="text" placeholder='Enter your password' value={password} onChange={handlePassword}/><br/><p style={{color:"red"}}>{passwordError}</p><br/>
//         <button type="submit">Submit</button>
//       </form>
//     </div>
    
//   )
// }

// export default Appintegrate


import React, { useState } from "react";
import axios from "axios";

function App() {
  const [data, setData] = useState([]);

  function getData() {
    axios
      .get("https://api.escuelajs.co/api/v1/categories")
      .then((res) => {
        setData(res.data);   
        console.log(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  return (
    <div>
      <button onClick={getData}>Get Data</button>

      {data.map((item) => (
        <div key={item.id}>
          <p>{item.name}</p>
          <img src={item.image} width="100" alt="img" />
        </div>
      ))}
    </div>
  );
}

export default App;