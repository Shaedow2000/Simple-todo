import { useLoaderData } from "react-router";
import Heading from "../components/Heading";
import Section from "../components/Section";

function Home() {
  const { todos } = useLoaderData();

  return (
    <main>
      <Heading value={"Incomplete todos"} />
      <Section items={todos} />
    </main>
  );
}

export default Home;
