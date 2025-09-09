import { createBrowserRouter } from "react-router-dom";
import Singup from "../Components/Sing-up/Singup";
import Login from "../Components/Log-in/Login";
import Forgetpassword from "../Components/Forgetpassword/Forgetpassword";
import Homepage from "../Components/Homepage/Homepage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Singup />
  },
  {
    path: "login",
    element: <Login />
  },
  {
    path: "homepage",
    element: <Homepage />
  },
  {
    path: "forgetpassword",
    element: <Forgetpassword />
  },
]);
