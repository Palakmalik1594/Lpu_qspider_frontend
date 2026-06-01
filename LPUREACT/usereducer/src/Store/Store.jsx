import {createStore} from "redux"
import Reducer from "../Reducer/Reducer";

let store=createStore(Reducer)

// Why we are passing reducer here
// Store needs reducer to know how to update state when dispatch sends an action
// reducer gives the latest store(state)
export default store
