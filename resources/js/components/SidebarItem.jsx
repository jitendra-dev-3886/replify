import { NavLink } from "react-router-dom";

export default function SidebarItem({ to, icon, label }) {
  return (
    <li className="relative px-6 py-3">
      <NavLink
        to={to}
        className={({ isActive }) =>
          `inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 ${
            isActive
              ? "text-gray-800 dark:text-gray-100"
              : "text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
          }`
        }
      >
        {({ isActive }) => (
          <>
            {isActive && (
              <span
                className="absolute inset-y-0 left-0 w-1 bg-purple-600 rounded-tr-lg rounded-br-lg"
              />
            )}

            {icon}

            <span className="ml-4">{label}</span>
          </>
        )}
      </NavLink>
    </li>
  );
}
