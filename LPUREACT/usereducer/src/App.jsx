// import React from 'react'
// import { useReducer } from 'react'
// function reducer(state,action){
//   switch(action.type){
//     case "INCREMENT":
//         return state+1
//         case "DECREMENT":
//             return state>0?state-1:state
//             case "RESET":
//                 return 0;
                
//   }
// }
// const App = () => {
//   let initialState=0;

//   let[state,dispatch]=useReducer(reducer,initialState)
//   return (
//     <div>
//       <h1>Count: {state}</h1>
//       <button onClick={dispatch({type:"INCREMENT"})}>Increment</button>
//       <button onClick={dispatch({type:"DECREMENT"})}>Decrement</button>
//       <button onClick={dispatch({type:"RESET"})}>Reset</button>
      
//     </div>
//   )
// }

// export default App

// import React, { useReducer } from 'react';

// function reducer(state, action) {
//   switch (action.type) {
//     case "INCREMENT":
//       return state + action.payload;
//     case "DECREMENT":
//       return state - 1;
//     case "RESET":
//       return 0;
//     default:
//       return state;
//   }
// }

// const App = () => {
//   let initialState = 0;

//   let [state, dispatch] = useReducer(reducer, initialState);

//   return (
//     <div>
//       <h1>Count: {state}</h1>

//       <button onClick={() => dispatch({ type: "INCREMENT" ,payload:5})}>
//         Increment
//       </button>

//       <button onClick={() => dispatch({ type: "DECREMENT" })}>
//         Decrement
//       </button>

//       <button onClick={() => dispatch({ type: "RESET" })}>
//         Reset
//       </button>
//     </div>
//   );
// };

// export default App;
import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
const App = () => {
// Use dispatch() is a hook used to send the action object
// UseSelector is a hook used to get the data or redirect from the store,so it will accept one callback function and 
// callback function will accept one parameter ,that parameter is nothing but store and automatically it comes from
// redux store
let dispatch=useDispatch()
let count=useSelector((state)=>{
    return state.count;
  })

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={()=>dispatch({type:"INCREMENT"})}>Increment</button>
      <button onClick={()=>dispatch({type:"DECREMENT"})}>Decrement</button>
      <button onClick={()=>dispatch({type:"RESET"})}>Reset</button>
    </div>
  )
}

export default App