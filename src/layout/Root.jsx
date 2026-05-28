import { Outlet } from "react-router";
import "./layouts.css";

function RootLayout() {
  return (
    <section id="root-layout">
      <Outlet />
    </section>
  );
}

export default RootLayout;
