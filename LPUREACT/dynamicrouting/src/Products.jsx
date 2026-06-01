// import items from './Data'
// import { Link } from "react-router-dom"

// const Products = () => {
//   return (
//     <div style={{
//       display: "flex",
//       justifyContent: "space-between",
//       margin: "25px auto",
//       width: "80%"
//     }}>
//       {items.map((product) => {
//         return (
//           <div key={product.id} style={{
//             textAlign: "center",
//             border: "1px solid blue",
//             padding: "15px"
//           }}>
//             <h1>Name: <b>{product.name}</b></h1>
//             <h2>Brand: <b>{product.brand}</b></h2>
//             <h3>Price: <b>{product.price}</b></h3>

//             <Link to={`/product/${product.id}`}>
//               View details
//             </Link>
//           </div>
//         )
//       })}
//     </div>
//   )
// }

// export default Product
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Products = () => {
  let [data, setData] = useState([]);

  useEffect(() => {
    async function fetching() {
      try {
        let response = await fetch("https://fakestoreapi.com/products");
        let actualData = await response.json();
        setData(actualData);
      } catch (error) {
        console.log(error);
      }
    }
    fetching();
  }, []);

  return (
    <div style={{
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "20px",
  padding: "20px"
}}>
      {data.map((ele) => {
        return (
          <div key={ele.id} style={{
  border: "2px solid grey",
  width: "250px",
  textAlign: "center",
  padding: "15px",
  backgroundColor: "lightblue",
  borderRadius: "10px"
}}>
            <img 
        src={ele.image} 
        alt={ele.title} 
        style={{ width: "150px", height: "150px", objectFit: "contain" ,display:"block",margin:"0 auto"}}
    />
            <h1>Category: <b>{ele.category}</b></h1>
            <p>Title: <b>{ele.title}</b></p>
            <Link to={`/product/${ele.id}`}>View Details</Link>
          </div>
        );
      })}
    </div>
  );
};

export default Products;