import { Form } from "react-router";
import Heading from "../components/Heading";
import { useNavigation } from "react-router";

function New() {
  const navigation = useNavigation();

  return (
    <>
      <Heading value={"New task"} />
      <Form method="post" className="new-task-form">
        <input type="text" placeholder="task" name="title" />
        <button className="button" type="submit">
          {navigation.formAction === "/new" ? "Loading..." : "Create"}
        </button>
      </Form>
    </>
  );
}

export default New;
