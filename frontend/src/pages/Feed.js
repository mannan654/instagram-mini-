import { useEffect, useState } from "react";
import api from "../api";

function Feed() {
  const [posts, setPosts] = useState([]);

  const fetchFeed = async () => {
    const res = await api.get("/posts/feed");
    setPosts(res.data);
  };

  useEffect(() => {
    fetchFeed();
  }, []);

  const likePost = async (postId) => {
    await api.post(`/posts/${postId}/like`);
    fetchFeed();
  };

  const commentOnPost = async (postId) => {
    const text = prompt("Enter your comment");
    if (!text) return;

    await api.post(`/posts/${postId}/comment`, { text });
    fetchFeed();
  };

  return (
    <div>
      <h2>Home Feed</h2>

      {posts.map((post) => (
        <div
          key={post._id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "20px"
          }}
        >
          <img src={post.imageUrl} alt="post" width="300" />
          <p>{post.caption}</p>

         <p>Likes: {post.likes ? post.likes.length : 0}</p>


          <button onClick={() => likePost(post._id)}>
            Like
          </button>

          <button onClick={() => commentOnPost(post._id)}>
            Comment
          </button>

          <div style={{ marginTop: "10px" }}>
  <strong>Comments:</strong>

  {post.comments && post.comments.length === 0 && (
    <p>No comments yet</p>
  )}

  {post.comments && post.comments.map((c, index) => (
    <p key={index}>• {c.text}</p>
  ))}
</div>

        </div>
      ))}
    </div>
  );
}

export default Feed;
