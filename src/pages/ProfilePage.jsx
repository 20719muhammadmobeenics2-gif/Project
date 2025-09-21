import React from "react";
import ProfileInfo from "../components/ProfileInfo";
import PostCard from "../components/PostCard";
import CommentList from "../components/CommentList";

const mockUser = {
  username: "Alice",
  avatar: "https://ui-avatars.com/api/?name=Alice",
  bio: "Frontend developer and React enthusiast.",
  score: 120,
};

const mockPosts = [
  {
    _id: "1",
    title: "How to Learn React Fast?",
    content:
      "React is a powerful UI library. Start by learning components, props, and state.",
    tags: ["react", "frontend"],
    author: "Alice",
    votes: 12,
  },
];

const mockComments = [
  { id: 1, author: "Alice", text: "Thanks for the tips!", date: "2025-09-21" },
  { id: 2, author: "Alice", text: "Great post!", date: "2025-09-20" },
];

export default function ProfilePage() {
  return (
    <div>
      <ProfileInfo user={mockUser} />
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-2">My Posts</h2>
        {mockPosts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-2">My Comments</h2>
        <CommentList comments={mockComments} />
      </div>
    </div>
  );
}
