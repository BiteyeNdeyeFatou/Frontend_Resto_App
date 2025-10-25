// src/components/DashboardLayout.jsx
import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "../Header";

export default function DashboardLayout({ children, user, logout }) {
  const [openSidebarToggle, setOpenSidebarToggle] = useState(false);

  const toggleSidebar = () => setOpenSidebarToggle(!openSidebarToggle);

  return (
    <div className="flex min-h-screen bg-yellow-100">
      {/* Sidebar */}
      <Sidebar openSidebarToggle={openSidebarToggle} />

      {/* Contenu principal */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <Header OpenSidebar={toggleSidebar} user={user} logout={logout} />

        {/* Contenu de la page */}
        <main className="flex-1 p-10">
          {children}
        </main>
      </div>
    </div>
  );
}
