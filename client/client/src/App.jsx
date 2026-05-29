import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // comments state
  const [comment, setComment] = useState({});
  const [comments, setComments] = useState({});

  const API = "http://localhost:5000";

  // -------------------
  // GET POSTS
  // -------------------
  const getPosts = async () => {
    const res = await axios.get(`${API}/posts`);
    setPosts(res.data);
  };

  // -------------------
  // CREATE POST
  // -------------------
  const addPost = async () => {
    await axios.post(`${API}/posts`, {
      title,
      content,
    });

    setTitle("");
    setContent("");
    getPosts();
  };

  // -------------------
  // DELETE POST
  // -------------------
  const deletePost = async (id) => {
    await axios.delete(`${API}/posts/${id}`);
    getPosts();
  };

  // -------------------
  // GET COMMENTS
  // -------------------
  const getComments = async (postId) => {
    const res = await axios.get(`${API}/comments/${postId}`);

    setComments((prev) => ({
      ...prev,
      [postId]: res.data,
    }));
  };

  // -------------------
  // ADD COMMENT
  // -------------------
  const addComment = async (postId) => {
    if (!comment[postId]) return;

    await axios.post(`${API}/comments`, {
      postId,
      text: comment[postId],
    });

    setComment((prev) => ({
      ...prev,
      [postId]: "",
    }));

    getComments(postId);
  };

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Blog Platform</h1>

      {/* CREATE POST */}
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />
      <br />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <br />
      <br />

      <button onClick={addPost}>Add Post</button>

      <hr />

      {/* POSTS LIST */}
      {posts.map((p) => (
        <div
          key={p.id}
          style={{
            marginBottom: "30px",
            padding: "10px",
            border: "1px solid #ccc",
          }}
        >
          <h3>{p.title}</h3>
          <p>{p.content}</p>

          <button onClick={() => deletePost(p.id)}>Delete</button>

          {/* COMMENT SECTION */}
          <div style={{ marginTop: "10px" }}>
            <input
              placeholder="Write comment"
              value={comment[p.id] || ""}
              onChange={(e) =>
                setComment((prev) => ({
                  ...prev,
                  [p.id]: e.target.value,
                }))
              }
            />

            <button onClick={() => addComment(p.id)}>
              Add Comment
            </button>

            <button onClick={() => getComments(p.id)}>
              Load Comments
            </button>

            {/* SHOW COMMENTS */}
            <div style={{ marginTop: "10px" }}>
              {(comments[p.id] || []).map((c) => (
                <p key={c.id} style={{ marginLeft: "10px" }}>
                  💬 {c.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
<div style={{
  padding: "20px",
  fontFamily: "Arial",
  maxWidth: "600px",
  margin: "auto"
}}></div>
export default App;