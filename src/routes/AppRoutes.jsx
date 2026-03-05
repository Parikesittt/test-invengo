import { Routes, Route } from "react-router-dom";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Login from "../pages/Login";
import NotesPage from "../pages/NotesPage";
import PrivateRoute from "../components/PrivateRoute";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";
import DemoMidtransPage from "../pages/DemoMidtransPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/notes" element={<PrivateRoute><NotesPage /></PrivateRoute>} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      <Route path="/demo-midtrans" element={<DemoMidtransPage />} />
      <Route path="*" element={<h1>404 Not Found</h1>} />
    </Routes>
  );
}
