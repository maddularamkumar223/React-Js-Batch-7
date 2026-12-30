import { useState } from "react";
import { Base_URl, productContext } from "../Uitilies";

const ProductProvider = ({ children }) => {
  let [details, setDetails] = useState({
    status: null,
    products: null,
    message: null,
  });

  let { status, products, message } = details;
  let addProduct = async (productData) => {
    try {
      let response = await fetch(`${Base_URl}/products`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(productData),
      });
      console.log(response);
      setDetails({
        ...details,
        status: response.status,
        message: "Product Added Successfully",
      });
    } catch (error) {
      console.log(error.message);
      setDetails({ ...details, message: error.message });
    }
  };

  let handleStatusAndMessage = () => {
    setDetails({ ...details, status: null, message: null });
  };
  return (
    <productContext.Provider
      value={{ addProduct, products, message, status, handleStatusAndMessage }}
    >
      {children}
    </productContext.Provider>
  );
};

export default ProductProvider;
