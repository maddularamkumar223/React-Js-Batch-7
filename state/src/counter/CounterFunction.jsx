import React from "react";
const CounterFunction = () => {
  let [count, setCount] = React.useState(0);
  console.log(count);
  return (
    <>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <button onClick={() => setCount(count - 1)}>Sub</button>
      <button onClick={() => setCount(0)}>reset</button>
    </>
  );
};
export default CounterFunction;
