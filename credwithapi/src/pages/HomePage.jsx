import { useContext, useEffect } from "react";
import { productContext } from "../Uitilies";
import { Link } from "react-router-dom";

const HomePage = () => {
  let { fetchProducts, products, deleteProduct, status,handleStatusAndMessage } =
    useContext(productContext);
  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (status === 200) {
      fetchProducts();
      handleStatusAndMessage();
    }
  }, [status]);
  products===null && <h1>Loading...</h1>;
  return (
    <div>
      {products?.map((product) => {
        return (
          <article>
            <h2>Product Name: {product.product_name}</h2>
            <p>Product Price: {product.product_price}</p>
            <p>Product Rating: {product.product_rating}</p>
            <div>
              <Link to="/addProduct" state={product}>Edit</Link>
              <button
                onClick={() => {
                  deleteProduct(product.id);
                }}
              >
                Delete
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default HomePage;
