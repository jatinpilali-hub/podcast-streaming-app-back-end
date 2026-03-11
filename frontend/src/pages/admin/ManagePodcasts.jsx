import { useEffect, useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import AdminHeader from "../../components/admin/AdminHeader";
import PodcastTable from "../../components/admin/PodcastTable";
import { getAllAdminPodcasts, adminDeletePodcast } from "../../api/adminApi";
import Loader from "../../components/common/Loader";

function ManagePodcasts() {
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPodcasts = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await getAllAdminPodcasts();
      setPodcasts(res.data);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load podcasts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPodcasts();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this podcast?");

    if (!confirmDelete) return;

    try {
      await adminDeletePodcast(id);
      fetchPodcasts();
    } catch (err) {
      alert(err?.response?.data?.message || "Delete failed");
    }
  };

  return (
    <MainLayout showSidebar={true}>
      <AdminHeader
        title="Manage Podcasts"
        subtitle="View and delete all uploaded podcasts"
      />

      {loading && <Loader />}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        <PodcastTable podcasts={podcasts} onDelete={handleDelete} />
      )}
    </MainLayout>
  );
}

export default ManagePodcasts;