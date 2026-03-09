import React from "react";
import { createRoot } from "react-dom/client";
import AppRouter from "./router.jsx";
import "@fortawesome/fontawesome-free/css/all.min.css";


createRoot(document.getElementById("app")).render(<AppRouter />);
