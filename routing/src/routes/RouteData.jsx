import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import HomePage from "../pages/HomePage";
import AboutUs from "./../pages/AboutUs";
import Products from "../pages/products/Products";
import ContactPage from "../pages/ContactPage";
import Men from "./../pages/products/Men";
import Women from "./../pages/products/Women";
import Kids from "./../pages/products/Kids";

const RouterData = createBrowserRouter([
  {
    element: <App />,
    path: "/",
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        element: <ContactPage />,
        path: "/contactPage",
      },
      {
        element: <AboutUs />,
        path: "/aboutUs",
      },
      {
        element: <Products />,
        path: "/products",
        children: [
          {
            element: <Men />,
            index: true,
          },
          {
            element: <Women />,
            path: "/products/women",
          },
          {
            element: <Kids />,
            path: "/products/kids",
          },
        ],
      },
    ],
  },
]);
export default RouterData;
