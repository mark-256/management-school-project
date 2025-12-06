import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../auth/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <Link to="/" style={{ fontWeight: 600, marginRight: 12 }}>
          School
        </Link>
        <span className="nav">
          <Link to="/">Home</Link>
          {user ? (
            <>
              {user.role === "admin" && (
                <Link to="/admin/classes">Classes</Link>
              )}
              {user.role === "teacher" && (
                <Link to="/teacher/attendance">Attendance</Link>
              )}
              {user.role === "student" && (
                <Link to="/student/schedule">Schedule</Link>
              )}
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </span>
      </div>
    </div>
  );
}
