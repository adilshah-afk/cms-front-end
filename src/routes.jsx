import { BrowserRouter, Routes, Route } from "react-router";
import App from "./App";
import Login from "./Login";
import LandingPage from "./LandingPage";
import Admin from "./Admin/Admin";
import CareerPage from "./Pages/Careers";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Example: later you can add a Home page */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/careers" element={<CareerPage />} />

        {/* 404 fallback */}
        <Route path="*" element={<div>404 - Page Not Found</div>} />
      </Routes>
    </BrowserRouter>
  );
}
