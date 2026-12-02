console.log("Start");
let productDisplayContainer = document.createElement("section");
document.body.append(productDisplayContainer);
let fetchProducts = async () => {
  try {
    let response = await fetch("https://fakestoreapi.com/products");
    let responseData = await response.json();
    responseData.map((product) => {
      let container = document.createElement("article");
      let title = document.createElement("p");
      let descriptions = document.createElement("p");
      let price = document.createElement("p");
      let image = document.createElement("img");
      let addToCart = document.createElement("button");

      title.innerHTML = product.title;
      descriptions.innerHTML = product.description.slice(0, 50);
      price.innerHTML = product.price;

      image.src = product.image;
      addToCart.innerHTML = "Add To Cart";

      container.append(image, title, descriptions, price, addToCart);
      productDisplayContainer.append(container);
    });
  } catch (error) {
    alert("Try Again Something Went Wrong");
  }
};

fetchProducts();
console.log("End");
