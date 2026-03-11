import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

function Sidebar() {
  const { user } = useAuth();

  return (
    <aside className="sidebar">
      <h3>Menu</h3>

      <Link to="/">Home</Link>
      <Link to="/podcasts">All Podcasts</Link>

      {user && (
        <>
          <Link to="/my-channel">My Channel</Link>
          <Link to="/my-podcasts">My Podcasts</Link>
          <Link to="/upload-podcast">Upload Podcast</Link>
        </>
      )}

      {user?.role === "admin" && (
        <>
          <h4>Admin</h4>
          <Link to="/admin">Dashboard</Link>
          <Link to="/admin/users">Manage Users</Link>
          <Link to="/admin/podcasts">Manage Podcasts</Link>
        </>
      )}
    </aside>
  );
}

export default Sidebar;