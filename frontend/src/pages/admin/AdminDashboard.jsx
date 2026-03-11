import { Link } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import AdminHeader from "../../components/admin/AdminHeader";

function AdminDashboard() {
  return (
    <MainLayout showSidebar={true}>
      <AdminHeader
        title="Admin Dashboard"
        subtitle="Manage users and all uploaded podcasts"
      />

      <div className="admin-dashboard-grid">
        <div className="admin-card">
          <h3>Manage Users</h3>
          <p>View all registered users and their account details.</p>
          <Link to="/admin/users" className="watch-btn">
            Open Users
          </Link>
        </div>

        <div className="admin-card">
          <h3>Manage Podcasts</h3>
          <p>View all uploaded podcasts and delete any podcast.</p>
          <Link to="/admin/podcasts" className="watch-btn">
            Open Podcasts
          </Link>
        </div>
      </div>
    </MainLayout>
  );
}

export default AdminDashboard;