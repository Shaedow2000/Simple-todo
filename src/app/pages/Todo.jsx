import { useLoaderData } from "react-router";
import Heading from "../components/Heading";
import { useSearchParams } from "react-router";
import { useParams } from "react-router";

function Todo() {
  const [searchParams] = useSearchParams();
  const params = useParams();
  const { todo } = useLoaderData();

  return (
    <>
      <Heading value={todo.title ? todo.title : searchParams.get("title")} />
      <p>id: {params.id}</p>
      <p>state: {todo.completed ? "completed" : "incomplete"}</p>
    </>
  );
}

export default Todo;
