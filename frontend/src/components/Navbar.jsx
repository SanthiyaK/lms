import { useEffect, useState } from "react";
import { logout } from "../utils/auth";

export default function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get user from localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    logout();
  };

  return (
    <nav style={{ 
      padding: "15px 20px", 
      background: "#f8f9fa", 
      marginBottom: 20,
      borderBottom: "1px solid #dee2e6",
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      {/* Left side - Navigation links */}
      <div>
        <a href="/courses" style={{ marginRight: 15, textDecoration: 'none', color: '#007bff' }}>Courses</a>
        
        {user?.role === 'admin' || user?.role === 'instructor' ? (
          <>
            <a href="/create-course" style={{ marginRight: 15, textDecoration: 'none', color: '#007bff' }}>Create Course</a>
            <a href="/create-instructor" style={{ marginRight: 15, textDecoration: 'none', color: '#007bff' }}>Create Instructor</a>
          </>
        ) : null}
        
        {user?.role === 'admin' ? (
          <a href="/enrollments" style={{ marginRight: 15, textDecoration: 'none', color: '#007bff' }}>Enrollments</a>
        ) : null}

        {user?.role === 'student' ? (
          <a href="/enrollments" style={{ marginRight: 15, textDecoration: 'none', color: '#007bff' }}>My Enrollments</a>
        ) : null}
      </div>

      {/* Right side - User info & Auth */}
      {user ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span style={{ color: '#495057' }}>
            Welcome, <strong>{user.name}</strong> ({user.role})
          </span>
          <button 
            onClick={handleLogout}
            style={{ 
              padding: '5px 15px', 
              background: '#dc3545', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
            onMouseOver={(e) => e.target.style.background = '#c82333'}
            onMouseOut={(e) => e.target.style.background = '#dc3545'}
          >
            Logout
          </button>
        </div>
      ) : (
        <div>
          <a href="/login" style={{ marginRight: 15, textDecoration: 'none', color: '#007bff' }}>Login</a>
          <a href="/register" style={{ textDecoration: 'none', color: '#007bff' }}>Register</a>
        </div>
      )}
    </nav>
  );
}