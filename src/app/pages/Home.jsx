import { useLoaderData, useSearchParams } from "react-router";
import Heading from "../components/Heading";
import Section from "../components/Section";

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { todos } = useLoaderData();

  function handleClick() {
    const page = searchParams.get("page");
    setSearchParams({ page: Number(page) + 1 });
  }

  return (
    <>
      <Heading value={"Incomplete todos"} />
      <Section items={todos} />
      <button className="button" onClick={handleClick}>
        Show more...
      </button>
    </>
  );
}

export default Home;
