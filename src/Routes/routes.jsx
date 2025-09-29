import { createBrowserRouter } from "react-router-dom";
import Login from "../Auth/Login";
import Home from "../page/Home";

export const routes = createBrowserRouter([
  {
    path: "login",
    element: <Login />,
  },
  {
    path: "",
    element: <Home />,
  },
]);
