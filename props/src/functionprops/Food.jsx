import DisplayData from "../compoents/DisplayData";

let Food = () => {
  let foodItems = [
    {
      name: "Biryani",
      price: 280,
      rating: 5,
    },
    {
      name: "Pizza",
      price: 599,
      rating: 3,
    },
    {
      name: "Bonda",
      price: 40,
      rating: 4,
    },
    {
      name: "Noodels",
      price: 90,
      rating: 4,
    },
    {
      name: "Shawharama",
      price: 150,
      rating: 4,
    },
  ];
  //   return (
  //     <>
  //       {foodItems.map((product) => {
  //         return (
  //           <article>
  //             <h2>Food name: {product.name}</h2>
  //             <p>Food Price: {product.price}</p>
  //             <p>Food Rating: {product.rating}</p>
  //           </article>
  //         );
  //       })}
  //     </>
  //   );

  return <DisplayData data={foodItems} displayName={"Food"} />;
};
export default Food;
