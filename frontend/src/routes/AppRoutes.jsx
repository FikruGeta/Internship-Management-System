
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";

import Dashboard from "../pages/Dashboard";
import StudentDashboard from "../pages/StudentDashboard";
import SupervisorDashboard from "../pages/SupervisorDashboard";
import AdminDashboard from "../pages/AdminDashboard";
import InternshipApplication from "../pages/InternshipApplication";
import Placement from "../pages/Placement";
import Organizations from "../pages/Organizations";
import Reports from "../pages/Reports";
import Profile from "../pages/Profile";

import MainLayout from "../layouts/MainLayout";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes> 

        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Pages with common layout */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/supervisor-dashboard" element={<SupervisorDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/internship-application" element={<InternshipApplication />} />
          <Route path="/placement" element={<Placement />} />
          <Route path="/organizations" element={<Organizations />} />
          <Route path="/reports" element={<Reports />} />
         <Route path="/profile" element={<Profile />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes; 
