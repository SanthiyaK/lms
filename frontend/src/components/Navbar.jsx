import { useEffect, useState } from "react";
import api from "../api";
import { logout } from "../utils/auth";

export default function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get("/auth")
      .then(res => setUser(res.data))
      .catch(() => setUser(null));  
  }, []);

  return (
    <nav style={{ padding: 20, background: "#eee" }}>
      <a href="/courses">Courses</a> |{" "}
      <a href="/create-course">Create Course</a> |{" "}
      <a href="/create-instructor">Create Instructor</a> |{" "}

      {user ? (
        <>
          <span>Welcome, {user.name}</span>
          <button style={{ marginLeft: 20 }} onClick={logout}>
            Logout
          </button>
        </>
      ) : (
        <>
          <a href="/login">Login</a> |{" "}
          <a href="/register">Register</a>
        </>
      )}
    </nav>
  );
}
