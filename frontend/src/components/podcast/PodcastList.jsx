import PodcastCard from "./PodcastCard";

function PodcastList({ podcasts }) {
  if (!podcasts || podcasts.length === 0) {
    return <p>No podcasts available.</p>;
  }

  return (
    <div className="podcast-grid">
      {podcasts.map((podcast) => (
        <PodcastCard key={podcast._id} podcast={podcast} />
      ))}
    </div>
  );
}

export default PodcastList;