import { createBrowserRouter } from "react-router";
import RootLayout from "./layout/Root";
import AppLayout from "./layout/App";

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
            Component: () => {},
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
