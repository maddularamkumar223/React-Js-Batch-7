import { useState } from "react";
import AddProducts from "./products/AddProducts";
import DisplayProducts from "./products/DisplayProducts";

const App = () => {
  let [displayProducts, setDisplayProducts] = useState([]);

  let updateProducts = (data) => {
    setDisplayProducts([...displayProducts, data]);
  };
  return (
    <section>
      <article>
        <AddProducts updateProducts={updateProducts} />
      </article>
      <article>
        <DisplayProducts displayProducts={displayProducts} />
      </article>
    </section>
  );
};

export default App;
