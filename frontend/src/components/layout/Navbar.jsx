import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">
          PodcastApp
        </Link>
      </div>

      <nav className="navbar-center">
        <Link to="/">Home</Link>
        <Link to="/podcasts">Podcasts</Link>

        {user && (
          <>
            <Link to="/my-channel">My Channel</Link>
            <Link to="/my-podcasts">My Podcasts</Link>
            <Link to="/upload-podcast">Upload</Link>
          </>
        )}

        {user?.role === "admin" && <Link to="/admin">Admin</Link>}
      </nav>

      <div className="navbar-right">
        {!user ? (
          <>
            <Link to="/login" className="nav-btn">
              Login
            </Link>
            <Link to="/signup" className="nav-btn signup-btn">
              Signup
            </Link>
          </>
        ) : (
          <>
            <span className="user-name">
              {user.name} {user.role === "admin" && "(Admin)"}
            </span>
            <button onClick={handleLogout} className="nav-btn logout-btn">
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;