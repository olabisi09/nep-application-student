import { createBrowserRouter } from "react-router-dom";
import Home from "./screens/home/main";
import Login from "./screens/login/main";
import Register from "./screens/register/main";
import ClientLayout from "./layouts/clientLayout/clientLayout";

// export const routes = createBrowserRouter([
//   {
//     element: <ClientLayout />,
//     children: [
//       {
//         path: "/",
//         element: <Home />,
//       },
//       {
//         path: "/login",
//         element: <Login />,
//       },
//       {
//         path: "/register",
//         element: <Register />,
//       },
//     ],
//   },
// ]);

export const routes = {
  auth: {
    login: '/login',
    register: '/register',
  },
  main: {
    contactUs: '/contact-us',
  }
}
