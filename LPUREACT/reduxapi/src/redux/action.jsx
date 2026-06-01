
export const fetchProducts = () => {
  return async (dispatch) => {
    dispatch({ type: "LOADING" });

    try {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();

      dispatch({
        type: "SUCCESS",
        payload: data
      });

    } catch (error) {
      dispatch({
        type: "ERROR",
        payload: error.message
      });
    }
  };
};