import { useDispatch, useSelector } from "react-redux";
import { dec, inc } from "../slice/CounterSlice";

const Counter = () => {
  let dispatch = useDispatch(); // IT is used to dispatch the actions

  // ! useSelector : Used to read the state values from the store

  let { count } = useSelector((state) => state.counter);
  console.log(count);
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(inc(2))}>Add</button>
      <button onClick={() => dispatch(dec(2))}>Dec</button>
    </div>
  );
};

export default Counter;
