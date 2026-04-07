import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <header className="topbar">
      <div>
        <p className="brand-kicker">Web App</p>
        <NavLink className="brand-mark" to="/">
          Clean Eating
        </NavLink>
      </div>

      <nav className="topnav">
        <NavLink to="/">Recipes</NavLink>
        {isAuthenticated && <NavLink to="/tracker">Meal Tracker</NavLink>}
        {isAuthenticated && <NavLink to="/dashboard">Dashboard</NavLink>}
      </nav>

      <div className="topbar-actions">
        {isAuthenticated ? (
          <>
            <div className="user-chip">
              <span>{user?.name?.split(" ")[0]}</span>
              <small>{user?.email}</small>
            </div>
            <button className="ghost-button" onClick={logout} type="button">
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink className="ghost-button" to="/login">
              Login
            </NavLink>
            <NavLink className="primary-button" to="/signup">
              Sign Up
            </NavLink>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
