import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import VoteButtons from "../components/VoteButtons";
import Tag from "../components/Tag";
import CommentList from "../components/CommentList";
import CommentForm from "../components/CommentForm";
import AIHelpers from "../components/AIHelpers";

export default function PostPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock single post (later this will come from backend)
  const post = {
    _id: id,
    title: "How to Learn React Fast?",
    author: "Alice",
    date: "Sept 21, 2025",
    content:
      "React is a powerful UI library. Start by learning components, props, and state. Then practice with small projects.",
    tags: ["react", "frontend"],
    upvotes: 12,
    downvotes: 2,
  };

  // Mock comments (later dynamic)
  const [comments, setComments] = useState([
    {
      id: 1,
      author: "Bob",
      text: "Great tips! I also recommend using hooks early.",
      date: "2025-09-21",
    },
    {
      id: 2,
      author: "Charlie",
      text: "Don’t forget about React Router for navigation.",
      date: "2025-09-20",
    },
  ]);

  const handleAddComment = (text) => {
    setComments([
      ...comments,
      {
        id: comments.length + 1,
        author: "You",
        text,
        date: new Date().toISOString().slice(0, 10),
      },
    ]);
  };

  const handleSummarize = () => {
    alert("AI summary: Key takeaways from this post...");
  };
  const handleGenerateDraft = () => {
    alert("AI draft: Here is a suggested post draft...");
  };

  return (
    <div className="bg-white rounded shadow p-6 border border-gray-200">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-4 flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        <span className="text-xl">&#8592;</span>
        <span>Back</span>
      </button>

      {/* Post Title */}
      <h1 className="text-2xl font-bold text-gray-800">{post.title}</h1>
      <p className="text-sm text-gray-500">
        by {post.author} • {post.date}
      </p>

      {/* Post Content */}
      <p className="mt-4 text-gray-700">{post.content}</p>

      {/* Tags */}
      <div className="mt-3 flex gap-2">
        {post.tags.map((tag, index) => (
          <Tag key={index} label={tag} />
        ))}
      </div>

      {/* Voting */}
      <div className="mt-4">
        <VoteButtons upvotes={post.upvotes} downvotes={post.downvotes} />
      </div>

      {/* AI Helpers */}
      <AIHelpers
        onSummarize={handleSummarize}
        onGenerateDraft={handleGenerateDraft}
      />

      {/* Comments Section */}
      <div className="mt-6">
        <h2 className="text-lg font-semibold">Comments</h2>
        <CommentList comments={comments} />
        <CommentForm onSubmit={handleAddComment} />
      </div>
    </div>
  );
}
