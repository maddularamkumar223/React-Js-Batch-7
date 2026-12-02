import React from "react";
import ReactDom from "react-dom/client";

console.log(React);
console.log(ReactDom);

let h1 = document.createElement("h1");
h1.innerHTML = "Good Morning";
console.log(h1);

let reactH1 = React.createElement("h1", null, "Good Morning");
console.log(reactH1);
let p = React.createElement("p", { id: "para" }, "This a react second class");

let article = React.createElement("article", null, reactH1, p);

ReactDom.createRoot(document.getElementById("root")).render(article);
