import React from "react";
import Products from "./products/Products";
import FunctionBased from "./FunctionBased";
import ArrowFunctionBased from "./ArrowFunctionBased";

class App extends React.Component {
  render() {
    return (
      <>
      <ArrowFunctionBased/>
        <h1>Good Morning I am a a class based component</h1>;
        <Products />
        <FunctionBased />
      </>
    );
  }
}

export default App;
