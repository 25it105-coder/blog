const express = require("express");

const app = express();

app.use(express.json());

console.log("Blog server running...");

// In-memory storage
let posts = [];

/* -------------------
   CREATE POST
-------------------*/
app.post("/posts", (req, res) => {
  const { title, content } = req.body;

  const newPost = {
    id: Date.now(),
    title,
    content
  };

  posts.push(newPost);

  res.json(newPost);
});

/* -------------------
   GET ALL POSTS
-------------------*/
app.get("/posts", (req, res) => {
  res.json(posts);
});
/* -------------------
   COMMENTS SYSTEM
-------------------*/

let comments = [];

// Add comment to a post
app.post("/comments", (req, res) => {
  const { postId, text } = req.body;

  const newComment = {
    id: Date.now(),
    postId,
    text
  };

  comments.push(newComment);

  res.json(newComment);
});

// Get comments for a post
app.get("/comments/:postId", (req, res) => {
  const postComments = comments.filter(
    (c) => c.postId == req.params.postId
  );

  res.json(postComments);
});
/* -------------------
   DELETE POST
-------------------*/
app.delete("/posts/:id", (req, res) => {
  posts = posts.filter(p => p.id != req.params.id);

  res.json({ message: "Post deleted" });
});

/* -------------------
   SERVER START
-------------------*/
app.listen(5000, () => {
  console.log("Server running on port 5000");
});