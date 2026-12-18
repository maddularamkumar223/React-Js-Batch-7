import { useState } from "react";
import AddProducts from "./products/AddProducts";
import DisplayProducts from "./products/DisplayProducts";

const App = () => {
  let [displayProducts, setDisplayProducts] = useState([]);

  let updateProducts = (data) => {
    setDisplayProducts([...displayProducts, data]);
  };
  let removeProduct = (id) => {
    let filterProducts = displayProducts.filter((product) => product.id != id);
    setDisplayProducts(filterProducts);
  };

  let updateProductDetails = (data) => {
    setDisplayProducts((prev) =>
      prev.map((product) => (product.id === data.id ? data : product)),
    );
  };
  return (
    <section>
      <article>
        <AddProducts updateProducts={updateProducts} />
      </article>
      <article>
        <DisplayProducts
          displayProducts={displayProducts}
          removeProduct={removeProduct}
          updateProductDetails={updateProductDetails}
        />
      </article>
    </section>
  );
};

export default App;
