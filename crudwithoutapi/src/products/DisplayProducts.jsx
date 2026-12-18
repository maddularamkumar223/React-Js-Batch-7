import { useState } from "react";
import UpdateProduct from "./UpdateProduct";

const DisplayProducts = ({
  displayProducts,
  removeProduct,
  updateProductDetails,
}) => {
  let [popup, setPopup] = useState(false);
  let [singleProduct, setSingleProduct] = useState(null);
  let updatePopup = () => {
    setPopup(false);
  };
  return (
    <>
      {displayProducts?.map((product) => {
        return (
          <aside key={product?.id}>
            <h1>Product Name: {product?.product_name}</h1>
            <p>Product Price: {product?.product_price}</p>
            <p>Product Rating: {product?.product_rating}</p>
            <button onClick={() => removeProduct(product.id)}>
              Remove Product
            </button>
            <button
              onClick={() => {
                setPopup(true);
                setSingleProduct(product);
              }}
            >
              Edit Product
            </button>
          </aside>
        );
      })}
      {popup && (
        <UpdateProduct
          singleProduct={singleProduct}
          updateProductDetails={updateProductDetails}
          updatePopup={updatePopup}
        />
      )}
    </>
  );
};

export default DisplayProducts;
