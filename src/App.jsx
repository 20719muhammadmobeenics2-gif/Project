import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import FeedPage from "./pages/FeedPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import PostPage from "./pages/PostPage";
import CreateEditPostPage from "./pages/CreateEditPostPage";
import ProfilePage from "./pages/ProfilePage";
import LeaderboardPage from "./pages/LeaderboardPage";
import React, { useState } from "react";

// Initial mock data
const initialUsers = [
  {
    _id: "1",
    username: "Alice",
    avatar: "https://ui-avatars.com/api/?name=Alice",
    bio: "Frontend developer.",
    score: 120,
  },
  {
    _id: "2",
    username: "Bob",
    avatar: "https://ui-avatars.com/api/?name=Bob",
    bio: "Backend expert.",
    score: 98,
  },
  {
    _id: "3",
    username: "Charlie",
    avatar: "https://ui-avatars.com/api/?name=Charlie",
    bio: "Fullstack dev.",
    score: 75,
  },
];
const initialPosts = [
  {
    _id: "1",
    title: "How to Learn React Fast?",
    content:
      "React is a powerful UI library. Start by learning components, props, and state.",
    tags: ["react", "frontend"],
    author: "Alice",
    authorId: "1",
    upvotes: 12,
    downvotes: 2,
    comments: [
      { id: 1, author: "Bob", text: "Great tips!", date: "2025-09-21" },
      {
        id: 2,
        author: "Charlie",
        text: "Don’t forget about React Router.",
        date: "2025-09-20",
      },
    ],
  },
  {
    _id: "2",
    title: "Best Practices for Node.js",
    content: "Always handle errors and use async/await for clean code.",
    tags: ["nodejs", "backend"],
    author: "Bob",
    authorId: "2",
    upvotes: 8,
    downvotes: 1,
    comments: [],
  },
];

export default function App() {
  const [users, setUsers] = useState(initialUsers);
  const [posts, setPosts] = useState(initialPosts);

  // Add a new post
  const handleAddPost = (data) => {
    const newPost = {
      _id: (posts.length + 1).toString(),
      ...data,
      author: users[0].username, // mock: first user
      authorId: users[0]._id,
      upvotes: 0,
      downvotes: 0,
      comments: [],
    };
    setPosts([newPost, ...posts]);
  };

  // Add a comment to a post
  const handleAddComment = (postId, text) => {
    setPosts((posts) =>
      posts.map((post) =>
        post._id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: post.comments.length + 1,
                  author: users[0].username,
                  text,
                  date: new Date().toISOString().slice(0, 10),
                },
              ],
            }
          : post
      )
    );
  };

  // Vote on a post
  const handleVotePost = (postId, type) => {
    setPosts((posts) =>
      posts.map((post) => {
        if (post._id !== postId) return post;
        let upvotes = post.upvotes;
        let downvotes = post.downvotes;
        if (type === "up") upvotes++;
        if (type === "down") downvotes++;
        return { ...post, upvotes, downvotes };
      })
    );
    // Update user score (mock: +10 for upvote, -2 for downvote)
    setUsers((users) =>
      users.map((u) => {
        if (u._id === posts.find((p) => p._id === postId).authorId) {
          return { ...u, score: u.score + (type === "up" ? 10 : -2) };
        }
        return u;
      })
    );
  };

  // AI helpers (mock)
  const handleSummarize = (postId) => {
    alert("AI summary: Key takeaways from this post...");
  };
  const handleGenerateDraft = () => {
    alert("AI draft: Here is a suggested post draft...");
  };

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/feed"
            element={<FeedPage posts={posts} onVote={handleVotePost} />}
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/post/:id"
            element={
              <PostPage
                posts={posts}
                onVote={handleVotePost}
                onAddComment={handleAddComment}
                onSummarize={handleSummarize}
                onGenerateDraft={handleGenerateDraft}
              />
            }
          />
          <Route
            path="/create"
            element={<CreateEditPostPage onAddPost={handleAddPost} />}
          />
          <Route
            path="/profile"
            element={
              <ProfilePage
                user={users[0]}
                posts={posts.filter((p) => p.authorId === users[0]._id)}
              />
            }
          />
          <Route
            path="/leaderboard"
            element={<LeaderboardPage users={users} />}
          />
        </Routes>
      </div>
    </>
  );
}
