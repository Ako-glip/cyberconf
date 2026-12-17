import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
import {
  AdminConferences,
  AdminRoute,
  AdminUsers,
  Conference,
  Home,
  Layout,
  Login,
  NotFound,
} from "./components";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "conferences/:id", element: <Conference /> },
      { path: "login", element: <Login /> },
      {
        path: "admin/conferences",
        element: (
          <AdminRoute>
            <AdminConferences />
          </AdminRoute>
        ),
      },
      {
        path: "admin/users",
        element: (
          <AdminRoute>
            <AdminUsers />
          </AdminRoute>
        ),
      },
      // * : route « attrape-tout », affichée pour toute URL inconnue (le menu reste visible)
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);