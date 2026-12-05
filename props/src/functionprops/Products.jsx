import DisplayData from "../compoents/DisplayData";

let Products = () => {
  let products = [
    {
      name: "Mobile",
      price: 30000,
      rating: 4.5,
    },
    {
      name: "Laptop",
      price: 65000,
      rating: 4,
    },
    {
      name: "Watch",
      price: 12000,
      rating: 4.2,
    },
    {
      name: "Tv",
      price: 80000,
      rating: 5,
    },
    {
      name: "AC",
      price: 42000,
      rating: 4.8,
    },
  ];
  //   return (
  //     <>
  //       {products.map((product) => {
  //         return (
  //           <article>
  //             <h2>Product name: {product.name}</h2>
  //             <p>Product Price: {product.price}</p>
  //             <p>Product Rating: {product.rating}</p>
  //           </article>
  //         );
  //       })}
  //     </>
  //   );

  return <DisplayData data={products} displayName={"Product"} />;
};
export default Products;
