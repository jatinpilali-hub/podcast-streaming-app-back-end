import useAuth from "../../hooks/useAuth";

function AdminHeader({ title = "Admin Dashboard", subtitle = "Manage platform data" }) {
  const { user } = useAuth();

  return (
    <div className="admin-header">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="admin-header-user">
        <span>Welcome, {user?.name || "Admin"}</span>
      </div>
    </div>
  );
}

export default AdminHeader;