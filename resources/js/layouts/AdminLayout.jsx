import React, { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import Header from "../components/Header.jsx";

export default function AdminLayout({ children }) {
  const [dark, setDark] = useState(false);
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [isPagesMenuOpen, setIsPagesMenuOpen] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div className={`flex h-screen bg-gray-50 dark:bg-gray-900 ${isSideMenuOpen ? "overflow-hidden" : ""}`}>
        <Sidebar
          isSideMenuOpen={isSideMenuOpen}
          setIsSideMenuOpen={setIsSideMenuOpen}
          isPagesMenuOpen={isPagesMenuOpen}
          setIsPagesMenuOpen={setIsPagesMenuOpen}
        />

        <div className="flex flex-col flex-1 w-full">
          <Header
            onOpenMobileMenu={() => setIsSideMenuOpen(true)}
            dark={dark}
            setDark={setDark}
          />

          <main className="h-full overflow-y-auto">
            <div className="container px-6 py-6 mx-auto">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
 