import { Form } from "react-router";
import Heading from "../components/Heading";
import { useNavigation } from "react-router";
import { useActionData } from "react-router";

function New() {
  const navigation = useNavigation();
  const actionData = useActionData();

  return (
    <>
      <Heading value={"New task"} />
      <Form method="post" className="new-task-form">
        <input type="text" placeholder="task" name="title" />
        <button className="button" type="submit">
          {navigation.formAction === "/new" ? "Loading..." : "Create"}
        </button>

        {actionData?.error && <p>An error occured {actionData.error}</p>}
      </Form>
    </>
  );
}

export default New;
