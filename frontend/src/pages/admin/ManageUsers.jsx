import { useEffect, useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import AdminHeader from "../../components/admin/AdminHeader";
import { getAllUsers } from "../../api/adminApi";
import Loader from "../../components/common/Loader";

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await getAllUsers();
      setUsers(res.data);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <MainLayout showSidebar={true}>
      <AdminHeader
        title="Manage Users"
        subtitle="View all registered users"
      />

      {loading && <Loader />}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        <div className="users-table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Channel Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined Date</th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.channelName || "N/A"}</td>
                    <td>{user.email}</td>
                    <td>
                      <span
                        className={
                          user.role === "admin" ? "role-badge admin" : "role-badge user"
                        }
                      >
                        {user.role}
                      </span>
                    </td>
                    <td>
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </MainLayout>
  );
}

export default ManageUsers;