import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import HomePage from "../pages/HomePage";
import AddProduct from "../pages/AddProduct";

let RouteData = createBrowserRouter([
  {
    element: <App />,
    path: "/",
    children: [
      {
        element: <HomePage />,
        index: true,
      },
      {
        element: <AddProduct />,
        path: "/addProduct",
      },
    ],
  },
]);

export default RouteData;
