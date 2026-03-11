import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import { getMyPodcasts, deletePodcast } from "../../api/podcastApi";

function MyPodcasts() {
  const [podcasts, setPodcasts] = useState([]);

  const fetchPodcasts = async () => {
    try {
      const res = await getMyPodcasts();
      setPodcasts(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchPodcasts();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this podcast?");

    if (!confirmDelete) return;

    try {
      await deletePodcast(id);
      fetchPodcasts();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <MainLayout showSidebar={true}>
      <div className="my-podcasts-page">
        <h1 className="my-podcasts-title">My Podcasts</h1>

        {podcasts.length === 0 ? (
          <div className="empty-podcast-box">
            <h3>No podcasts uploaded yet</h3>
            <p>Upload your first podcast to see it here.</p>
            <Link to="/upload-podcast" className="upload-now-btn">
              Upload Now
            </Link>
          </div>
        ) : (
          <div className="my-podcast-list">
            {podcasts.map((podcast) => (
              <div key={podcast._id} className="my-podcast-card">
                <div className="my-podcast-info">
                  <h3>{podcast.title}</h3>
                  <p>
                    {podcast.description?.length > 100
                      ? podcast.description.slice(0, 100) + "..."
                      : podcast.description}
                  </p>
                </div>

                <div className="my-podcast-actions">
                  <Link to={`/podcast/${podcast._id}`} className="view-btn">
                    View
                  </Link>

                  <Link
                    to={`/edit-podcast/${podcast._id}`}
                    className="edit-btn"
                  >
                    Edit
                  </Link>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(podcast._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default MyPodcasts;