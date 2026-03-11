import { Link } from "react-router-dom";

function PodcastCard({ podcast }) {
  const backendBase = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  const thumbnailUrl = podcast.thumbnail?.startsWith("http")
    ? podcast.thumbnail
    : `${backendBase}${podcast.thumbnail?.startsWith("/") ? "" : "/"}${podcast.thumbnail}`;

  return (
    <div className="podcast-card">
      <div className="podcast-image-wrapper">
        <img
          src={thumbnailUrl}
          alt={podcast.title}
          className="podcast-thumbnail"
        />
      </div>

      <div className="podcast-info">
        <h3>{podcast.title}</h3>
        <p>
          {podcast.description?.length > 80
            ? podcast.description.slice(0, 80) + "..."
            : podcast.description}
        </p>

        <p className="podcast-channel">
          Channel: {podcast.uploadedBy?.channelName || "Unknown"}
        </p>

        <Link to={`/podcast/${podcast._id}`} className="watch-btn">
          Watch Podcast
        </Link>
      </div>
    </div>
  );
}

export default PodcastCard;