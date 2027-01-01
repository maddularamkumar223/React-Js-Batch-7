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
      setDetails({ ...details, message: error.message });
    }
  };

  let handleStatusAndMessage = () => {
    setDetails({ ...details, status: null, message: null });
  };

  let fetchProducts = async () => {
    try {
      let response = await fetch(`${Base_URl}/products`);
      let responseData = await response.json();
      setDetails({ ...details, products: responseData });
    } catch (error) {
      setDetails({ ...details, message: error.message });
    }
  };

  let deleteProduct = async (id) => {
    try {
      let response = await fetch(`${Base_URl}/products/${id}`, {
        method: "DELETE",
      });
      console.log(response);
      setDetails({ ...details, status: response.status });
    } catch (error) {
      setDetails({ ...details, message: error.message });
    }
  };

  let editProduct = async (productData,id) => {
    try {
      let response = await fetch(`${Base_URl}/products/${id}`, {
        method: "PUT",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(productData),
      });
      console.log(response);
      setDetails({
        ...details,
        status: response.status,
        message: "Product Edited Successfully",
      });
    } catch (error) {
      setDetails({ ...details, message: error.message });
    }
  };
  return (
    <productContext.Provider
      value={{
        addProduct,
        products,
        message,
        status,
        handleStatusAndMessage,
        fetchProducts,
        deleteProduct,
        editProduct
      }}
    >
      {children}
    </productContext.Provider>
  );
};

export default ProductProvider;
