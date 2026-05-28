import { useLoaderData, useNavigate, useParams } from "react-router";
import Heading from "../components/Heading";
import Section from "../components/Section";

function Home() {
  const navigate = useNavigate();
  const params = useParams();
  const { todos } = useLoaderData();

  function handleClick() {
    navigate(`/?page=${params.page ? params.limit + 1 : 2}`);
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
