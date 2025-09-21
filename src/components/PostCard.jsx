import React from "react";
import { Link, useNavigate } from "react-router-dom";
import VoteButtons from "./VoteButtons";

export default function PostCard({ post }) {
  return (
    <div className="bg-white rounded shadow p-4 mb-4 border border-gray-200">
      {/* Title + Tags */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">
          <Link to={`/post/${post._id}`}>{post.title}</Link>
        </h2>
        {post.tags?.length > 0 && (
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
            {post.tags.join(", ")}
          </span>
        )}
      </div>

      {/* Content */}
      <p className="text-gray-700 mt-2">{post.content}</p>

      {/* Footer: Author + Voting */}
      <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
        <span>By {post.author || "Anonymous"}</span>
        <VoteButtons
          upvotes={post.upvotes || 0}
          downvotes={post.downvotes || 0}
        />
      </div>
    </div>
  );
}
