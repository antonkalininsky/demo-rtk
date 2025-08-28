import { createBrowserRouter, RouterProvider } from "react-router";
import { HomePage } from "pages/home";
import { DiscussionPage } from "pages/discussion";
import { RouterNames } from "@/shared/router";

const router = createBrowserRouter([
  {
    path: RouterNames.HOME,
    element: <HomePage />,
  },
  {
    path: RouterNames.DISCUSSION,
    element: <DiscussionPage />,
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
