import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
      <div className="container px-6 py-4 mx-auto text-sm text-gray-600 dark:text-gray-300 flex items-center justify-between">
        <span>© {new Date().getFullYear()} Replify. All rights reserved.</span>
        <span className="text-gray-500 dark:text-gray-400">Replify Dashboard</span>
      </div>
    </footer>
  );
}
