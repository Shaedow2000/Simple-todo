import { NavLink } from "react-router";
import Heading from "../components/Heading";

function Home() {
  return (
    <>
      <Heading value={"Home"} />
      <section className="home-buttons-section">
        <NavLink className={"button"}>See all tasks</NavLink>
        <NavLink className={"button"}>Create new task</NavLink>
      </section>
    </>
  );
}

export default Home;
