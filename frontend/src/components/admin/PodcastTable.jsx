import React from "react";

function PodcastTable({ podcasts = [], onDelete }) {
  const backendBase =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  if (!podcasts.length) {
    return <p>No podcasts found.</p>;
  }

  return (
    <div className="podcast-table-wrapper">
      <table className="podcast-table">
        <thead>
          <tr>
            <th>Thumbnail</th>
            <th>Title</th>
            <th>Description</th>
            <th>Channel</th>
            <th>Views</th>
            <th>Uploaded Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {podcasts.map((podcast) => {
            const thumbnailUrl = podcast.thumbnail?.startsWith("http")
              ? podcast.thumbnail
              : `${backendBase}${
                  podcast.thumbnail?.startsWith("/") ? "" : "/"
                }${podcast.thumbnail || ""}`;

            return (
              <tr key={podcast._id}>
                <td>
                  <img
                    src={thumbnailUrl}
                    alt={podcast.title}
                    className="admin-podcast-thumb"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/120x70?text=No+Image";
                    }}
                  />
                </td>

                <td className="podcast-title-cell">{podcast.title}</td>

                <td className="podcast-description-cell">
                  {podcast.description?.length > 70
                    ? podcast.description.slice(0, 70) + "..."
                    : podcast.description}
                </td>

                <td>
                  {podcast.uploadedBy?.channelName ||
                    podcast.uploadedBy?.name ||
                    "Unknown"}
                </td>

                <td>{podcast.views || 0}</td>

                <td>
                  {podcast.createdAt
                    ? new Date(podcast.createdAt).toLocaleDateString()
                    : "N/A"}
                </td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => onDelete && onDelete(podcast._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default PodcastTable;