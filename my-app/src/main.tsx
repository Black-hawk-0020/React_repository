import { createRoot } from "react-dom/client";
import "./index.css";
//import App from "./App.tsx";
import { MainLayout } from "./pages/mainLayout";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Posts } from "./pages/posts";
import { Users } from "./pages/users";
import { Comments } from "./pages/comments";
import { Jsonplaceholder } from "./pages/jsonplaceholder";
import { Dummyjson } from "./pages/dummyjson";
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "posts",
        element: <Posts />,
        children: [
          {
            path: "Jsonplaceholder",
            element: <Jsonplaceholder />,
          },
          { path: "dummyjson", element: <Dummyjson /> },
        ],
      },
      {
        path: "users",
        element: <Users />,
        children: [
          {
            path: "Jsonplaceholder",
            element: <Jsonplaceholder />,
          },
          { path: "dummyjson", element: <Dummyjson /> },
        ],
      },
      {
        path: "comments",
        element: <Comments />,
        children: [
          {
            path: "Jsonplaceholder",
            element: <Jsonplaceholder />,
          },
          { path: "dummyjson", element: <Dummyjson /> },
        ],
      },
    ],
  },
]);
createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
