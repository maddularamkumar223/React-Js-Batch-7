import { useState } from "react";
import Input from "../components/Input";

const UpdateProduct = ({
  singleProduct,
  updateProductDetails,
  updatePopup,
}) => {
  let [productDetails, setProductDetails] = useState({
    id: singleProduct.id,
    product_name: singleProduct.product_name,
    product_price: singleProduct.product_price,
    product_rating: singleProduct.product_rating,
  });
  let { product_name, product_rating, product_price } = productDetails;
  let formData = [
    {
      label: "product_name",
      placeholder: "Enter The Product Name",
      type: "text",
      value: product_name,
    },
    {
      label: "product_price",
      placeholder: "Enter The Product Price",
      type: "number",
      value: product_price,
    },
    {
      label: "product_rating",
      placeholder: "Enter The Product Rating",
      type: "number",
      value: product_rating,
    },
  ];
  let handleChange = (e) => {
    let { name, value } = e.target;
    setProductDetails({ ...productDetails, [name]: value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    updateProductDetails(productDetails);
    updatePopup();
  };
  return (
    <form onSubmit={handleSubmit}>
      {formData.map((value) => {
        return (
          <Input
            type={value.type}
            value={value.value}
            placeholder={value.placeholder}
            label={value.label}
            handleChange={handleChange}
          />
        );
      })}
      <button>Update Product Details</button>
      <button onClick={updatePopup}>Close</button>
    </form>
  );
};

export default UpdateProduct;
