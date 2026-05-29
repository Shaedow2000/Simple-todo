import { createBrowserRouter } from "react-router";
import RootLayout from "./layout/Root";
import AppLayout from "./layout/App";
import getTodosLoader from "./app/loaders/getTodos";
import Todos from "./app/pages/Todos";
import Home from "./app/pages/Home";
import getTodoByIdLoader from "./app/loaders/getTodoById";
import Todo from "./app/pages/Todo";
import New from "./app/pages/New";
import { redirect } from "react-router";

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
            action: async ({ request }) => {
              const data = await request.formData();
              const response = await fetch(
                `https://jsonplaceholder.typicode.com/todos`,
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json; charset=UTF-8",
                  },
                  body: JSON.stringify({
                    userId: 1,
                    title: data.get("title"),
                    completed: false,
                  }),
                },
              );

              const todo = await response.json();

              return redirect(
                `/task/${todo.id}?title=${todo.title.replaceAll(" ", "+")}`,
              );
            },
            Component: New,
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
