import { useNavigation } from "react-router";
import { NavLink } from "react-router";

function Button({ value, to }) {
  const navigation = useNavigation();
  const state = navigation.state;
  const location = navigation.location;

  const isLoading = state === "loading" && location.pathname === to;

  return (
    <NavLink className={"button"} to={to}>
      {isLoading ? "Loading..." : value}
    </NavLink>
  );
}

export default Button;
