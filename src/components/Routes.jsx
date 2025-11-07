import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Home from "./Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,

    children: [
      {
        index: true,
        loader: () => fetch("doctorsDetails.json"),
        path: "/",
        Component: Home
      },
    ],
  },
]);
