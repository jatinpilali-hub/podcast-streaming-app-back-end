import { useState } from "react";
import Button from "../common/Button";

function PodcastForm({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [thumbnail, setThumbnail] = useState(null);
  const [video, setVideo] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("thumbnail", thumbnail);
    formData.append("video", video);

    onSubmit(formData);
  };

  return (
    <form className="podcast-form modern-upload-form" onSubmit={handleSubmit}>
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
          <label>Thumbnail</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setThumbnail(e.target.files[0])}
            required
          />
          <small>Upload a cover image for your podcast</small>
        </div>

        <div className="file-box">
          <label>Video</label>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setVideo(e.target.files[0])}
            required
          />
          <small>Upload your podcast video file</small>
        </div>
      </div>

      <div className="upload-btn-wrap">
        <Button type="submit" className="upload-submit-btn">
          Upload Podcast
        </Button>
      </div>
    </form>
  );
}

export default PodcastForm;