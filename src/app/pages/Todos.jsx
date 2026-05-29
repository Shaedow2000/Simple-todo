import { useLoaderData, useSearchParams, useNavigation } from "react-router";
import Heading from "../components/Heading";
import Section from "../components/Section";
import { useParams } from "react-router";

function Todos() {
  const params = useParams();
  const state = params.completition;
  const [searchParams, setSearchParams] = useSearchParams();
  const navigation = useNavigation();
  const { todos } = useLoaderData();

  function handleClick() {
    const page = searchParams.get("page");
    setSearchParams({ page: Number(page) + 1 });
  }

  return (
    <>
      <Heading value={`${state} todos`} />
      <Section items={todos} />
      <button className="button" onClick={handleClick}>
        {navigation.state === "loading" ? "Loading..." : "Show more"}
      </button>
    </>
  );
}

export default Todos;
