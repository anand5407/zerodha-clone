import React from "react";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import { DashboardAuthProvider } from "./DashboardAuthContext";

const DashboardHome = () => {
  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

const Home = () => (
  <DashboardAuthProvider>
    <DashboardHome />
  </DashboardAuthProvider>
);

export default Home;
