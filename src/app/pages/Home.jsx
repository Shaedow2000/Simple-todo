import { NavLink } from "react-router";
import Heading from "../components/Heading";

function Home() {
  return (
    <>
      <Heading value={"Home"} />
      <section className="home-buttons-section">
        <NavLink to={"/all"} className={"button"}>
          See all tasks
        </NavLink>
        <NavLink to={"/new"} className={"button"}>
          Create new task
        </NavLink>
      </section>
    </>
  );
}

export default Home;
