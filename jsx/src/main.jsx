import React from "react";
import ReactDom from "react-dom/client";

let userName = "Ram";
let names = ["Ramya", "Ravi", "raghu", "siri", "Rahul", "Priya"];
let productDetails = {
  productName: "Mobile",
  price: 35000,
  rating: 5,
};

let demo = () => "I am a demo function";
ReactDom.createRoot(document.getElementById("root")).render(
  //   <React.Fragment>
  //     <h1>Good Morning</h1>
  //     <h2>Today we are leaning the jsx</h2>,
  //   </React.Fragment>,
  <>
    {/* <h1>Good Morning {userName}</h1>
    <h2>Today we are leaning the jsx</h2>
    <p>{99 * 100}</p>

    <article>
      {names.map((username) => {
        return <h2>Have a good day {username} 😊</h2>;
      })}
    </article>

    <article>
        <p>Product name: {productDetails.productName}</p>
        <p>Product price: {productDetails.price}</p>
        <p>Product rating: {productDetails.rating}</p> */}
    {/* </article> */}

    <article className="demo">{demo()}</article>
    <label htmlFor=""></label>
  </>,
);
