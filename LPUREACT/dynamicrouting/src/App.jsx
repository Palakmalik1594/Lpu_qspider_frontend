// import React from 'react'
// import Products from './Products'
// import ProductDetails from './ProductDetails'
// import {BrowserRouter,Routes,Route} from "react-router-dom"

// const App = () => {
//   return (
//     <div>
//       <BrowserRouter>
//       <Routes>
//           <Route path='/' element={<Products/>} />
//           <Route path='/product/:id' element={<ProductDetails/>} />
//         </Routes>
// </BrowserRouter>
//     </div>
//   )
// }

// export default App


import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Products from './Products'
import ProductDetails from './ProductDetails'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Products />}></Route>
          <Route path='/product/:id' element={<ProductDetails/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App