// src/redux/reducer.jsx

const initialState = {
  products: [],
  loading: false,
  error: null
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "LOADING":
      return { ...state, loading: true };

    case "SUCCESS":
      return {
        loading: false,
        products: action.payload,
        error: null
      };

    case "ERROR":
      return {
        loading: false,
        products: [],
        error: action.payload
      };

    default:
      return state;
  }
};

export default reducer;