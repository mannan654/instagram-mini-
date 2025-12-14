import { useState } from "react";
import api from "../api";

function CreatePost() {
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");

  const handleCreatePost = async () => {
    try {
      await api.post("/posts", {
        imageUrl,
        caption
      });

      window.location.href = "/feed";
    } catch (error) {
      alert("Post creation failed");
    }
  };

  return (
    <div>
      <h2>Create Post</h2>

      <input
        placeholder="Image URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
      />

      <input
        placeholder="Caption"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
      />

      <button onClick={handleCreatePost}>Post</button>
    </div>
  );
}

export default CreatePost;
