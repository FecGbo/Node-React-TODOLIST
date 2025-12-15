import React from 'react'
import { NavLink } from 'react-router-dom'

function Nav() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(!!localStorage.getItem('token'));

  React.useEffect(()=>{
    const handleStorageChange = () => {
      setIsLoggedIn(!!localStorage.getItem('token'));
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    }
  })



  return (
    <nav className="app-header" style={{ display: "flex", gap: 12, padding: 16, alignItems: "center", borderBottom: "1px solid #ccc" }}>
      <div className="header-left" style={{ fontWeight: 700 }}>Logo</div>
      <div className="header-mid" style={{ flex: 1, textAlign: "center", display: "flex", gap: 16, justifyContent: "center" }}>
        <NavLink to="/" className="app-title" style={{ color: "inherit", textDecoration: "none" }}>Home</NavLink>
        <NavLink to="/users" className="app-title" style={{ color: "inherit", textDecoration: "none" }}>Users List</NavLink>
        <NavLink to="/about" className="app-title" style={{ color: "inherit", textDecoration: "none" }}>About</NavLink>
        <NavLink to="/contact" className="app-title" style={{ color: "inherit", textDecoration: "none" }}>Contact</NavLink>
      </div>
      <div className="header-right" style={{ display: "flex", gap: 8 }}>
        {isLoggedIn ? (
          <NavLink
            to="/login"
            className="nav-link"
            style={{ color: "inherit", textDecoration: "none" }}
            onClick={() => {
              localStorage.removeItem('token');
              setIsLoggedIn(false);
            }}
          >
            Logout
          </NavLink>
        ) : (
          <>
            <NavLink to="/login" className="nav-link" style={{ color: "inherit", textDecoration: "none" }}>Login</NavLink>
            <NavLink to="/register" className="nav-link" style={{ color: "inherit", textDecoration: "none" }}>Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default Nav