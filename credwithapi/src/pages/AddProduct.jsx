import { useContext, useEffect, useState } from "react";
import InputField from "../components/InputField";
import Button from "./../components/Button";
import { productContext } from "../Uitilies";

const AddProduct = () => {
  let [productDetails, setProductDetails] = useState({
    product_name: "",
    product_price: "",
    product_rating: "",
  });
  let { product_name, product_rating, product_price } = productDetails;

  let { addProduct, message, status, handleStatusAndMessage } =
    useContext(productContext);

  let handleChange = (e) => {
    let { name, value } = e.target;
    setProductDetails({ ...productDetails, [name]: value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    console.log(productDetails);
    addProduct(productDetails);
    setProductDetails({
      product_name: "",
      product_price: "",
      product_rating: "",
    });
  };

  useEffect(() => {
    if (status === 201) {
      alert(message);
      handleStatusAndMessage();
    }
  }, [status]);
  let formData = [
    {
      name: "product_name",
      value: product_name,
      label: "Product Name",
      type: "text",
      placeholder: "Enter Your Product Name",
    },
    {
      name: "product_price",
      value: product_price,
      label: "Product Price",
      type: "number",
      placeholder: "Enter Your Product Price",
    },
    {
      name: "product_rating",
      value: product_rating,
      label: "Product rating",
      type: "number",
      placeholder: "Enter Your Product Rating",
    },
  ];
  return (
    <form onSubmit={handleSubmit}>
      {formData.map((formField) => {
        return (
          <InputField
            key={formField.name}
            label={formField.label}
            name={formField.name}
            value={formField.value}
            handleChange={handleChange}
            placeholder={formField.placeholder}
            type={formField.type}
          />
        );
      })}

      <aside>
        <Button buttonName={"Submit"} handleFunction={null} />
      </aside>
    </form>
  );
};

export default AddProduct;
