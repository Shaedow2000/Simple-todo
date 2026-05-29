import Footer from "../app/components/Footer";
import "./layouts.css";

import { Outlet } from "react-router";

function AppLayout() {
  return (
    <div id="app-layout">
      <Outlet />
      <Footer />
    </div>
  );
}

export default AppLayout;
