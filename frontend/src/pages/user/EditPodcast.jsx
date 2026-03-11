import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import { getPodcastById, updatePodcast } from "../../api/podcastApi";

function EditPodcast() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [thumbnail, setThumbnail] = useState(null);
  const [video, setVideo] = useState(null);

  useEffect(() => {
    const fetchPodcast = async () => {
      try {
        const res = await getPodcastById(id);
        setTitle(res.data.title || "");
        setDescription(res.data.description || "");
      } catch (error) {
        console.error(error);
      }
    };

    fetchPodcast();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);

    if (thumbnail) formData.append("thumbnail", thumbnail);
    if (video) formData.append("video", video);

    try {
      await updatePodcast(id, formData);
      alert("Podcast updated successfully");
      navigate("/my-podcasts");
    } catch (error) {
      alert(error?.response?.data?.message || "Update failed");
    }
  };

  return (
    <MainLayout showSidebar={true}>
      <div className="edit-page">
        <div className="edit-card">
          <div className="edit-header">
            <h1>Edit Podcast</h1>
            <p>Update your podcast title, description, thumbnail, or video.</p>
          </div>

          <form onSubmit={handleSubmit} className="podcast-form modern-upload-form">
            <div className="form-group">
              <label>Podcast Title</label>
              <input
                type="text"
                placeholder="Enter podcast title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Podcast Description</label>
              <textarea
                placeholder="Write a short description about your podcast"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="5"
                required
              />
            </div>

            <div className="upload-file-grid">
              <div className="file-box">
                <label>New Thumbnail</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setThumbnail(e.target.files[0])}
                />
                <small>Optional: upload a new thumbnail image</small>
              </div>

              <div className="file-box">
                <label>New Video</label>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => setVideo(e.target.files[0])}
                />
                <small>Optional: upload a new video file</small>
              </div>
            </div>

            <div className="upload-btn-wrap">
              <button type="submit" className="upload-submit-btn">
                Update Podcast
              </button>
            </div>
          </form>
        </div>
      </div>
    </MainLayout>
  );
}

export default EditPodcast;