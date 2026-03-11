import { Link, useLocation } from "react-router-dom";

function AdminSidebar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="admin-sidebar">
      <h2 className="admin-sidebar-title">Admin Panel</h2>

      <nav className="admin-sidebar-links">
        <Link
          to="/admin"
          className={isActive("/admin") ? "admin-link active" : "admin-link"}
        >
          Dashboard
        </Link>

        <Link
          to="/admin/users"
          className={isActive("/admin/users") ? "admin-link active" : "admin-link"}
        >
          Manage Users
        </Link>

        <Link
          to="/admin/podcasts"
          className={isActive("/admin/podcasts") ? "admin-link active" : "admin-link"}
        >
          Manage Podcasts
        </Link>
      </nav>
    </aside>
  );
}

export default AdminSidebar;