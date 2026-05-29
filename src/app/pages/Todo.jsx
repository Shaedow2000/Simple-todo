import { useLoaderData } from "react-router";
import Heading from "../components/Heading";

function Todo() {
  const { todo } = useLoaderData();

  return (
    <>
      <Heading value={todo.title} />
      <p>id: {todo.id}</p>
      <p>state: {todo.completed ? "completed" : "incomplete"}</p>
    </>
  );
}

export default Todo;
