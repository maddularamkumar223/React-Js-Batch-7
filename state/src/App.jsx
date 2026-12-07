import { useState } from "react";
import Navbar from "./addToCartFeature/Navbar";
import Products from "./addToCartFeature/Products";
// import CounterFunction from "./counter/CounterFunction";
// import CounterInClassBased from "./counter/CounterInClassBased";

let App = () => {
  let [cart, setCart] = useState([]);
  console.log(cart);

  let updateCart = (data) => {
    setCart([...cart, data]);
  };
  return (
    <>
      {/* <CounterInClassBased /> */}
      {/* <CounterFunction /> */}

      <Navbar cart={cart} />
      <hr />
      <Products updateCart={updateCart} />
    </>
  );
};
export default App;
