import "./components.css";

import { NavLink } from "react-router";

function Footer() {
  return (
    <div id="footer">
      <NavLink to={"/"}>Home</NavLink>
      <NavLink to={"/completed"}>Completed</NavLink>
      <NavLink to={"/incomplete"}>Incomplete</NavLink>
      <NavLink to={"/new"}>New</NavLink>
    </div>
  );
}

export default Footer;
