import { createBrowserRouter } from "react-router";
import RootLayout from "./layout/Root";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [],
  },
]);

export default router;
