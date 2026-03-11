import { useNavigate } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import PodcastForm from "../../components/podcast/PodcastForm";
import { uploadPodcast } from "../../api/podcastApi";

function UploadPodcast() {
  const navigate = useNavigate();

  const handleUpload = async (formData) => {
    try {
      await uploadPodcast(formData);
      alert("Podcast uploaded successfully");
      navigate("/my-podcasts");
    } catch (error) {
      alert(error?.response?.data?.message || "Upload failed");
    }
  };

  return (
    <MainLayout showSidebar={true}>
      <div className="upload-page">
        <div className="upload-card">
          <div className="upload-header">
            <h1>Upload Podcast</h1>
            <p>Add your title, description, thumbnail, and video.</p>
          </div>

          <PodcastForm onSubmit={handleUpload} />
        </div>
      </div>
    </MainLayout>
  );
}

export default UploadPodcast;