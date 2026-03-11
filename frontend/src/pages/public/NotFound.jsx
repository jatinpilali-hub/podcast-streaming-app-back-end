import { Link } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";

function NotFound() {
  return (
    <MainLayout>
      <div className="not-found-page">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for does not exist.</p>
        <Link to="/" className="hero-btn">
          Go Back Home
        </Link>
      </div>
    </MainLayout>
  );
}

export default NotFound;