// import React from 'react'
// import { useState } from 'react'
// const ApiIntegration = () => {
//   let [name,setName] = useState("")
//   let [email,setEmail] = useState("")
//   let [password,setPassword] = useState("")
//   let [avatar,setAvatar]=useState("")

//   function handleSubmit(e){
//     e.preventDefault()

//     fetch('https://api.escuelajs.co/api/v1/users/',{
//       method:"POST",
//       headers:{
//         "Content-Type":"application/json"
//       },
//       body:JSON.stringify({
//         name:name,
//         email:email,
//         password:password,
//         avatar:avatar

//       })

      
//     })
//   }
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input type="text" placeholder='Enter your name' value={name} onChange={(e) => setName(e.target.value)}/><br></br><br></br>
//         <input type="text" placeholder='Enter your email' value={email} onChange={(e) => setEmail(e.target.value)}/><br></br><br></br>
//         <input type="text" placeholder='Enter your password' value={password} onChange={(e) => setPassword(e.target.value)}/><br></br><br></br>
//         <input type="text" placeholder='Enter your image path' value={avatar} onChange={(e) => setAvatar(e.target.value)}
// /><br></br><br></br>
// <button type="submit">Submit</button>

//       </form>
//     </div>
//   )
// }

// export default ApiIntegration


import React from 'react'
import { useState } from 'react'
const ApiIntegration = () => {
  let [name,setName] = useState("")
  let [image,setimage]=useState("")

  // function handleSubmit(e){
  //   e.preventDefault()

  //   fetch('https://api.escuelajs.co/api/v1/categories/27',{
  //     method:"POST",
  //     headers:{
  //       "Content-Type":"application/json"
  //     },
  //     body:JSON.stringify({
  //       name:name,
  //       image:image
       

  //     })

      
  //   })
  // }
  //  function handleSubmit(e){
  //   e.preventDefault()

  //   fetch('https://api.escuelajs.co/api/v1/categories/27',{
  //     method:"PUT",
  //     headers:{
  //       "Content-Type":"application/json"
  //     },
  //     body:JSON.stringify({
  //       name:name,
  //       image:image
       

  //     })

      
  //   })
  // }

  function handleSubmit(e){
    e.preventDefault()

    fetch('https://api.escuelajs.co/api/v1/categories/27',{
      method:"DELETE",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        name:name,
        image:image
       

      })

      
    })
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Enter your name' value={name} onChange={(e) => setName(e.target.value)}/><br></br><br></br>
        <input type="text" placeholder='Enter your image path' value={image} onChange={(e) => setimage(e.target.value)}
/><br></br><br></br>
<button type="submit">Submit</button>

      </form>
    </div>
  )
}

export default ApiIntegration