let ArrowFunctionBased = () => {
  let productsData = [
    {
      name: "Mobile",
      price: 31000,
      rating: 5,
    },
    {
      name: "Laptop",
      price: 60000,
      rating: 4,
    },
    {
      name: "Projector",
      price: 100000,
      rating: 1,
    },
    {
      name: "PS6",
      price: 100000,
      rating: 5,
    },
  ];
  return (
    <article>
      <h1>I am a named function based component</h1>;
      {productsData.map((product) => {
        return (
          <div>
            <h2>{product.name}</h2>
            <p>{product.price}</p>
            <p>{product.rating}</p>
          </div>
        );
      })}
    </article>
  );
};

export default ArrowFunctionBased;
