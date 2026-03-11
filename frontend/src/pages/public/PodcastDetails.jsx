import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import PodcastPlayer from "../../components/podcast/PodcastPlayer";
import Loader from "../../components/common/Loader";
import {
  getPodcastById,
  incrementPodcastView,
  togglePodcastLike,
} from "../../api/podcastApi";
import useAuth from "../../hooks/useAuth";

function PodcastDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [podcast, setPodcast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [likeLoading, setLikeLoading] = useState(false);

  useEffect(() => {
    const fetchPodcast = async () => {
      try {
        setLoading(true);
        await incrementPodcastView(id);
        const res = await getPodcastById(id);
        setPodcast(res.data);
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to load podcast");
      } finally {
        setLoading(false);
      }
    };

    fetchPodcast();
  }, [id]);

  const handleLike = async () => {
    if (!user) {
      alert("Please login to like this podcast");
      return;
    }

    try {
      setLikeLoading(true);
      const res = await togglePodcastLike(id);

      setPodcast((prev) => ({
        ...prev,
        likesCount: res.data.likesCount,
      }));
    } catch (err) {
      alert(err?.response?.data?.message || "Like failed");
    } finally {
      setLikeLoading(false);
    }
  };

  return (
    <MainLayout>
      {loading && <Loader />}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && podcast && (
        <div className="podcast-details-page">
          <div className="podcast-video-card">
            <PodcastPlayer videoUrl={podcast.videoUrl} />
          </div>

          <div className="podcast-details-card">
            <div className="podcast-actions-row">
              <button
                className="like-btn"
                onClick={handleLike}
                disabled={likeLoading}
              >
                {likeLoading ? "Please wait..." : `❤️ Like (${podcast.likesCount || 0})`}
              </button>
            </div>

            <h1 className="podcast-details-title">{podcast.title}</h1>

            <p className="podcast-details-description">{podcast.description}</p>

            <div className="podcast-meta-grid">
              <div className="podcast-meta-box">
                <span className="meta-label">Channel</span>
                <span className="meta-value">
                  {podcast.uploadedBy?.channelName || "Unknown"}
                </span>
              </div>

              <div className="podcast-meta-box">
                <span className="meta-label">Views</span>
                <span className="meta-value">{podcast.views || 0}</span>
              </div>

              <div className="podcast-meta-box">
                <span className="meta-label">Likes</span>
                <span className="meta-value">{podcast.likesCount || 0}</span>
              </div>

              <div className="podcast-meta-box">
                <span className="meta-label">Uploaded</span>
                <span className="meta-value">
                  {new Date(podcast.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}

export default PodcastDetails;