import Heading from "../components/Heading";
import Button from "../components/Button";

function Home() {
  return (
    <>
      <Heading value={"Home"} />
      <section className="home-buttons-section">
        <Button to={"/all"} value={"Show all tasks"} />
        <Button to={"/new"} value={"Create new task"} />
      </section>
    </>
  );
}

export default Home;
