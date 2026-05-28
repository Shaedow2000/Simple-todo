import { createBrowserRouter } from "react-router";
import RootLayout from "./Layout";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [],
  },
]);

export default router;
