import { useEffect, useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import { getAllPodcasts } from "../../api/podcastApi";
import PodcastCard from "../../components/podcast/PodcastCard";

function AllPodcasts() {
  const [podcasts, setPodcasts] = useState([]);

  useEffect(() => {
    const fetchPodcasts = async () => {
      try {
        const res = await getAllPodcasts();
        setPodcasts(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPodcasts();
  }, []);

  return (
    <MainLayout>
      <div className="all-podcasts-page">
        <div className="page-header">
          <h1>All Podcasts</h1>
          <p>Explore all uploaded podcast videos.</p>
        </div>

        <div className="podcast-grid">
          {podcasts.map((podcast) => (
            <PodcastCard key={podcast._id} podcast={podcast} />
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

export default AllPodcasts;