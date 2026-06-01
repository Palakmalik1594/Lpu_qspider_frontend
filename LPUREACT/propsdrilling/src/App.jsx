import React from 'react'
import Navbar from './Navbar';

const App = () => {
  let username="Palak";
  return (
    <div>
      <palakcontext.Provider value={username}>
        <Navbar/>
      </palakcontext.Provider>
     
    </div>
  )
}

export default App