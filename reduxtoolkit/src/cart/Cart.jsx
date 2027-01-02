import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../slice/CartSlice";

const Cart = () => {
  //   let { products } = useSelector((state) => state.cart);
  let { products } = useSelector((state) => state.cart);
  console.log(products);

  let dispatch = useDispatch();
  return (
    <div>
      <h1>Product Count :{products}</h1>
      <button onClick={() => dispatch(addToCart())}>Add To Cart</button>
    </div>
  );
};

export default Cart;
