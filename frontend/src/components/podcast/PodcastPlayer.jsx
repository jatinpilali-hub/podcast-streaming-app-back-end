function PodcastPlayer({ videoUrl }) {
  const backendBase = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  const finalVideoUrl = videoUrl?.startsWith("http")
    ? videoUrl
    : `${backendBase}${videoUrl?.startsWith("/") ? "" : "/"}${videoUrl}`;

  return (
    <div className="podcast-player">
      <video controls preload="metadata">
        <source src={finalVideoUrl} type="video/mp4" />
        Your browser does not support video playback.
      </video>
    </div>
  );
}

export default PodcastPlayer;