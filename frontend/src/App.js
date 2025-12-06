import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import PrivateRoute from "./auth/PrivateRoute";
import RoleRoute from "./auth/RoleRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Classes from "./pages/admin/Classes";
import Students from "./pages/admin/Students";
import Attendance from "./pages/teacher/Attendance";
import Schedule from "./pages/student/Schedule";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/admin/classes"
            element={
              <PrivateRoute>
                <RoleRoute roles={["admin"]}>
                  <Classes />
                </RoleRoute>
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/students"
            element={
              <PrivateRoute>
                <RoleRoute roles={["admin"]}>
                  <Students />
                </RoleRoute>
              </PrivateRoute>
            }
          />

          <Route
            path="/teacher/attendance"
            element={
              <PrivateRoute>
                <RoleRoute roles={["teacher"]}>
                  <Attendance />
                </RoleRoute>
              </PrivateRoute>
            }
          />

          <Route
            path="/student/schedule"
            element={
              <PrivateRoute>
                <RoleRoute roles={["student"]}>
                  <Schedule />
                </RoleRoute>
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
