import { useLoaderData } from "react-router";

function Home() {
  const { todos } = useLoaderData();

  return <p>This is home</p>;
}

export default Home;
