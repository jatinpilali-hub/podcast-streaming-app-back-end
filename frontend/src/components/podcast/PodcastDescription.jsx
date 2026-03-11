function PodcastDescription({ podcast }) {
  if (!podcast) return null;

  return (
    <div className="podcast-description">
      <h2>{podcast.title}</h2>

      <p>{podcast.description}</p>

      <p>
        <strong>Channel:</strong>{" "}
        {podcast.uploadedBy?.channelName || "Unknown"}
      </p>

      <p>
        <strong>Views:</strong> {podcast.views}
      </p>

      <p>
        <strong>Likes:</strong> {podcast.likesCount}
      </p>

      <p>
        <strong>Uploaded:</strong>{" "}
        {new Date(podcast.createdAt).toLocaleDateString()}
      </p>
    </div>
  );
}

export default PodcastDescription;