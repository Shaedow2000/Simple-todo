import "./layouts.css";

import { Outlet } from "react-router";

function AppLayout() {
  return (
    <div id="app-layout">
      <Outlet />
    </div>
  );
}

export default AppLayout;
