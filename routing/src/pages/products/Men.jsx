import React from "react";
import { Link } from "react-router-dom";

const Men = () => {
  let products = [
    {
      id: 1,
      name: "Shirt",
      price: 1000,
      rating: 4.5,
    },
    {
      id: 2,
      name: "Jeans",
      price: 2000,
      rating: 4.0,
    },
    {
      id: 3,
      name: "Jacket",
      price: 3000,
      rating: 4.8,
    },
  ];
  return (
    <div>
      {products.map((product) => {
        return (
          <aside>
            <p>Name : {product.name}</p>
            <p>Price : {product.price}</p>
            <p>Rating : {product.rating}</p>
            <button>Add To Cart</button>
            <Link to={`/singleProduct/${product.id}`} state={product}>View Details</Link>
          </aside>
        );
      })}
    </div>
  );
};

export default Men;
