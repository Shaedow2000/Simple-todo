import Button from "./Button";
import "./components.css";

function Footer() {
  return (
    <div id="footer">
      <Button to={"/"} value={"Home"} />
      <Button to={"/completed"} value={"Completed"} />
      <Button to={"/incomplete"} value={"Incomplete"} />
      <Button to={"/new"} value={"New"} />
    </div>
  );
}

export default Footer;
