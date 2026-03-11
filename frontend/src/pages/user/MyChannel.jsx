import MainLayout from "../../components/layout/MainLayout";
import useAuth from "../../hooks/useAuth";

function MyChannel() {
  const { user } = useAuth();

  return (
    <MainLayout showSidebar={true}>
      <div className="channel-page">
        <h1 className="channel-title">{user?.channelName || "My Channel"}</h1>

        <div className="channel-card">
          <p>
            <strong>Channel Owner:</strong> {user?.name}
          </p>
          <p>
            <strong>Email:</strong> {user?.email}
          </p>
          <p className="channel-text">
            This page represents your podcast channel. You can upload and manage
            podcasts from here.
          </p>
        </div>
      </div>
    </MainLayout>
  );
}

export default MyChannel;