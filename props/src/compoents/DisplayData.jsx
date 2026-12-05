let DisplayData = ({ data, displayName }) => {
  console.log(data);
  return (
    <>
      {data.map((product) => {
        return (
          <article>
            <h2>
              {displayName} name: {product.name}
            </h2>
            <p>
              {displayName} Price: {product.price}
            </p>
            <p>
              {displayName} Rating: {product.rating}
            </p>
          </article>
        );
      })}
    </>
  );
  //   return "DisplayData";
};

export default DisplayData;
// let DisplayData = (props) => {
//   console.log(props);
//   return (
//     <>
//       {props.data.map((product) => {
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
//   //   return "DisplayData";
// };

// export default DisplayData;
