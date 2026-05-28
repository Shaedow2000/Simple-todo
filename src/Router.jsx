import { createBrowserRouter } from "react-router";
import RootLayout from "./layout/Root";
import AppLayout from "./layout/App";
import getTodos from "./app/loaders/getTodos";

const router = createBrowserRouter([
  {
    Component: RootLayout,
    children: [
      {
        path: "/",
        Component: AppLayout,
        children: [
          {
            index: true,
            loader: () => getTodos(10),
            Component: () => <></>,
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
