import { Suspense, useState } from "react";
import { Outlet } from "react-router";

import { Header } from "../../components/Header";
import { SideBar } from "../../components/SideBar";
import classes from "./dashboard.module.css";

export const DashBoardPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={classes.container}>
      {/* Header */}
      <Header onMenuClick={() => setIsSidebarOpen(true)} />

      <div className={classes.container__outlet}>
        {/* Sidebar */}
        <SideBar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Page Content */}
        <div
          className={classes.container__outlet__box}
          onClick={() => isSidebarOpen && setIsSidebarOpen(false)}
        >
          <Suspense fallback={<div role="status">Loading...</div>}>
            <Outlet />
          </Suspense>
        </div>
      </div>
    </div>
  );
};
