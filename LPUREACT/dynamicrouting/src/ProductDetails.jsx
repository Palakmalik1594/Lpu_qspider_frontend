// import {useParams} from 'react-router-dom'
// import items from './Data'

// const ProducetDetails = () => {
//     let obj=useParams()
//     console.log(obj);
//     let{id}=obj
//     console.log(id);

//     let actualProduct =items.find((item)=>{
//         return item.id===Number(id)
//     })
//     function handleClick(){
//         alert("Items added sucessfully..")
//     }
    
//   return (
//     <div style={{border:"3px solid grey" , width:"400px", textAlign:"center",
//         margin:"40px auto", padding:"10px"
//     }}>  
//         <h1>Name: <b>{actualProduct.name}</b></h1>
//         <h2>Name: <b>{actualProduct.brand}</b></h2>
//         <h3>Name: <b>{actualProduct.price}</b></h3>

//         <button onClick={handleClick} style={{backgroundColor:"green", 
//             padding:"10px 30px", color:"white"}}>Add to cart</button>
      
//     </div>
//   )
// }

// export default ProducetDetails


import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  let { id } = useParams();

  let [actualData, setActualdata] = useState(null);

  useEffect(() => {
    async function fetching() {
      try {
        let response = await fetch(`https://fakestoreapi.com/products/${id}`);
        let data = await response.json();
        setActualdata(data);
      } catch (error) {
        console.log(error);
      }
    }
    fetching();
  }, [id]);

  if (!actualData) {
    return <p>Loading...</p>;
  }

  return (
    <div style={{ border: "3px solid grey", width: "400px", textAlign: "center",
        margin: "40px auto", padding: "10px",backgroundColor:
"lightgrey",borderRadius:"10px"
    }}>
        <img 
      src={actualData.image} 
      alt={actualData.title}
      style={{ width: "200px", height: "200px", objectFit: "contain", 
       }}
    />
      <h1>Category: <b>{actualData.category}</b></h1>
      <p>Title: <b>{actualData.title}</b></p>
      <p>Price: <b>{actualData.price}</b></p>
    </div>
  );
};

export default ProductDetails;