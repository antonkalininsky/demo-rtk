import { createBrowserRouter, RouterProvider } from "react-router";
import { HomePage } from "pages/home";
import { ThreadPage } from "pages/thread";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/thread",
    element: <ThreadPage />,
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
