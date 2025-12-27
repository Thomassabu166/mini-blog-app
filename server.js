// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public')); // Frontend files folder

// 1. Connect to MongoDB
// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/blogDB')
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// 2. Create Schema
const postSchema = new mongoose.Schema({
    title: String,
    content: String
});
const Post = mongoose.model('Post', postSchema);

// 3. API Routes

// GET: Show all posts
app.get('/api/posts', async (req, res) => {
    const posts = await Post.find();
    res.json(posts);
});

// POST: Add new post
app.post('/api/posts', async (req, res) => {
    const newPost = new Post(req.body);
    await newPost.save();
    res.json(newPost);
});

// PUT: Edit post (Bonus)
app.put('/api/posts/:id', async (req, res) => {
    await Post.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Updated" });
});

// DELETE: Delete post (Bonus)
app.delete('/api/posts/:id', async (req, res) => {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

// Start Server
app.listen(3000, () => console.log("Server running on port 3000"));