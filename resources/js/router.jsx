import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Users from "./pages/Users.jsx";
import RelesPermission from "./pages/RelesPermission.jsx";


function Home() {
  return <h2>Home</h2>;
}

export default function AppRouter() {
  return (
    <BrowserRouter basename="/replify/public">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/users" element={<Users />} />
        <Route path="/roles-permission" element={<RelesPermission />} />
      </Routes>
    </BrowserRouter>
  );
}
