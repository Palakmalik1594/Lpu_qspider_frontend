import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./redux/action.jsx";
import "./App.css"; 

const App = () => {
  const dispatch = useDispatch();

  const products = useSelector((state) => state.products);
  const loading = useSelector((state) => state.loading);
  const error = useSelector((state) => state.error);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="container">
      <h1 className="title">Store Products</h1>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

      <div className="grid">
        {products.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.title} className="image" />

            <p className="titleText">{item.title}</p>
<p className="category">{item.category}</p>
<p className="price">₹ {item.price.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;