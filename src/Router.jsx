import { createBrowserRouter } from "react-router";
import RootLayout from "./layout/Root";
import AppLayout from "./layout/App";
import getTodosLoader from "./app/loaders/getTodos";
import Home from "./app/pages/Home";

const router = createBrowserRouter([
  {
    Component: RootLayout,
    children: [
      {
        path: "/",
        Component: AppLayout,
        children: [
          {
            path: ":completition",
            loader: getTodosLoader,
            Component: Home,
          },
          {
            path: "new",
            Component: () => {},
          },
          {
            path: "task/:id",
            loader: () => {},
            Component: () => {},
          },
        ],
      },
    ],
  },
]);

export default router;
