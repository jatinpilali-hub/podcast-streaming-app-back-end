import { Link } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";

function Home() {
  return (
    <MainLayout>
      <div className="home-page">
        <section className="hero-section">
          <h1>Welcome to PodcastApp</h1>
          <p>
            Watch amazing podcasts, explore different channels, and create your
            own podcast channel after signup.
          </p>

          <div className="hero-buttons">
            <Link to="/podcasts" className="hero-btn">
              Explore Podcasts
            </Link>

            <Link to="/signup" className="hero-btn secondary-btn">
              Create Channel
            </Link>
          </div>
        </section>

        <section className="feature-section">
          <div className="feature-card">
            <h3>Watch Podcasts</h3>
            <p>Anyone can watch and enjoy uploaded podcast videos.</p>
          </div>

          <div className="feature-card">
            <h3>Create Your Channel</h3>
            <p>Sign up and start uploading your own podcast content.</p>
          </div>

          <div className="feature-card">
            <h3>Admin Control</h3>
            <p>Admin can manage all podcasts and users from dashboard.</p>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}

export default Home;