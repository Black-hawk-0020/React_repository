import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { MainLayout } from "./pages/MainLayout";
import { Users } from "./pages/users";
import { Posts } from "./pages/posts";
import { Comments } from "./pages/comments";
import { Products } from "./pages/products";
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "comments", element: <Comments /> },
      { path: "posts", element: <Posts /> },
      { path: "products", element: <Products /> },
      { path: "users", element: <Users /> },
    ],
  },
]);
createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
