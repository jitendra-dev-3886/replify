import React, { useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Sidebar({
  isSideMenuOpen,
  setIsSideMenuOpen,
  isPagesMenuOpen,
  setIsPagesMenuOpen,
}) {
  const mobileRef = useRef(null);

  useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && setIsSideMenuOpen(false);
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [setIsSideMenuOpen]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!isSideMenuOpen) return;
      if (mobileRef.current && !mobileRef.current.contains(e.target)) {
        setIsSideMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [isSideMenuOpen, setIsSideMenuOpen]);

  const navBase =
    "inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200";

  const navLinkClass = ({ isActive }) =>
    `${navBase} ${isActive ? "text-gray-800 dark:text-gray-100" : ""}`;

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="z-20 hidden w-64 overflow-y-auto bg-white dark:bg-gray-800 md:block flex-shrink-0">
        <div className="py-4 text-gray-500 dark:text-gray-400">
          <Link
            className="ml-6 text-lg font-bold text-gray-800 dark:text-gray-200 flex items-center"
            to="/dashboard"
          >
            <img
              src="/replify/public/assets/img/output-onlinepngtools.png"
              alt="Replify"
              className="h-8 w-24 object-contain"
            />
          </Link>

          {/* Dashboard */}
          <ul className="mt-6">
            <li className="relative px-6 py-3">
              <NavLink to="/dashboard" className={navLinkClass}>
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span
                        className="absolute inset-y-0 left-0 w-1 bg-purple-600 rounded-tr-lg rounded-br-lg"
                        aria-hidden="true"
                      />
                    )}
                    {/* Original Windmill SVG */}
                    <svg
                      className="w-5 h-5"
                      aria-hidden="true"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span className="ml-4">Dashboard</span>
                  </>
                )}
              </NavLink>
            </li>
          </ul>

          <ul>
            {/* Forms */}
            <li className="relative px-6 py-3">
              <NavLink to="/users" className={navLinkClass}>
                <svg
                  className="w-5 h-5"
                  aria-hidden="true"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
                <span className="ml-4">Users</span>
              </NavLink>
            </li>

            {/* Cards */}
            <li className="relative px-6 py-3">
              <NavLink to="/cards" className={navLinkClass}>
                <svg
                  className="w-5 h-5"
                  aria-hidden="true"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <span className="ml-4">Roles</span>
              </NavLink>
            </li>

            {/* Charts */}
            <li className="relative px-6 py-3">
              <NavLink to="/charts" className={navLinkClass}>
                <svg
                  className="w-5 h-5"
                  aria-hidden="true"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                  <path d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                </svg>
                <span className="ml-4">Permissions</span>
              </NavLink>
            </li>

            {/* Buttons */}
            <li className="relative px-6 py-3">
              <NavLink to="/buttons" className={navLinkClass}>
                <svg
                  className="w-5 h-5"
                  aria-hidden="true"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                </svg>
                <span className="ml-4">Subscriptions</span>
              </NavLink>
            </li>

            {/* Modals */}
            <li className="relative px-6 py-3">
              <NavLink to="/modals" className={navLinkClass}>
                <svg
                  className="w-5 h-5"
                  aria-hidden="true"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span className="ml-4">Billings</span>
              </NavLink>
            </li>

            {/* Tables */}
            <li className="relative px-6 py-3">
              <NavLink to="/tables" className={navLinkClass}>
                <svg
                  className="w-5 h-5"
                  aria-hidden="true"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
                <span className="ml-4">Automation Rules</span>
              </NavLink>
            </li>

            {/* Pages dropdown */}
            <li className="relative px-6 py-3">
              <button
                type="button"
                className="inline-flex items-center justify-between w-full text-sm font-semibold transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200"
                onClick={() => setIsPagesMenuOpen((v) => !v)}
              >
                <span className="inline-flex items-center">
                  <svg
                    className="w-5 h-5"
                    aria-hidden="true"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                  <span className="ml-4">System Settings</span>
                </span>

                <svg className="w-4 h-4" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              {isPagesMenuOpen && (
                <ul className="p-2 mt-2 space-y-2 overflow-hidden text-sm font-medium text-gray-500 rounded-md shadow-inner bg-gray-50 dark:text-gray-400 dark:bg-gray-900">
                  <li className="px-2 py-1 transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200">
                    <NavLink className="w-full" to="/login">Login</NavLink>
                  </li>
                  <li className="px-2 py-1 transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200">
                    <NavLink className="w-full" to="/create-account">Create account</NavLink>
                  </li>
                  <li className="px-2 py-1 transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200">
                    <NavLink className="w-full" to="/forgot-password">Forgot password</NavLink>
                  </li>
                  <li className="px-2 py-1 transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200">
                    <NavLink className="w-full" to="/not-found">404</NavLink>
                  </li>
                  <li className="px-2 py-1 transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200">
                    <NavLink className="w-full" to="/blank">Blank</NavLink>
                  </li>
                </ul>
              )}
            </li>
          </ul>

          <div className="px-6 my-6">
            <Link
              className="flex items-center justify-between w-full px-4 py-2 text-sm font-medium leading-5 text-white transition-colors duration-150 bg-purple-600 border border-transparent rounded-lg hover:bg-purple-700 focus:outline-none focus:shadow-outline-purple"
              to="/register"
            >
              Create account <span className="ml-2" aria-hidden="true">+</span>
            </Link>
          </div>
        </div>
      </aside>

      {/* Backdrop */}
      {isSideMenuOpen && (
        <div
          className="fixed inset-0 z-10 flex items-end bg-black bg-opacity-50 sm:items-center sm:justify-center md:hidden"
          onClick={() => setIsSideMenuOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      {isSideMenuOpen && (
        <aside
          ref={mobileRef}
          className="fixed inset-y-0 z-20 flex-shrink-0 w-64 mt-16 overflow-y-auto bg-white dark:bg-gray-800 md:hidden"
        >
          <div className="py-4 text-gray-500 dark:text-gray-400">
            <Link className="ml-6 text-lg font-bold text-gray-800 dark:text-gray-200" to="/dashboard">
              Windmill
            </Link>
            {/* you can copy the same menu list here if you want full mobile menu */}
          </div>
        </aside>
      )}
    </>
  );
}
