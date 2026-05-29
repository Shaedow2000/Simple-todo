import { createBrowserRouter } from "react-router";
import RootLayout from "./layout/Root";
import AppLayout from "./layout/App";
import getTodosLoader from "./app/loaders/getTodos";
import Todos from "./app/pages/Todos";
import Home from "./app/pages/Home";
import getTodoByIdLoader from "./app/loaders/getTodoById";
import Todo from "./app/pages/Todo";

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
            Component: Home,
          },
          {
            path: ":completition",
            loader: getTodosLoader,
            Component: Todos,
          },
          {
            path: "new",
            Component: () => {},
          },
          {
            path: "task/:id",
            loader: getTodoByIdLoader,
            Component: Todo,
          },
        ],
      },
    ],
  },
]);

export default router;
