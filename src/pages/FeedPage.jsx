import React, { useEffect, useState } from "react";
import PostCard from "../components/PostCard";

export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // Use full backend URL
        const res = await fetch("http://localhost:5000/api/posts", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            // Uncomment this if you later implement JWT authentication
            // "Authorization": `Bearer ${localStorage.getItem("token")}`
          },
        });

        if (!res.ok) throw new Error("Failed to fetch posts");

        const data = await res.json();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <div>Loading posts...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Feed</h1>

      {posts.length === 0 ? (
        <div>No posts found.</div>
      ) : (
        posts.map((post) => <PostCard key={post._id} post={post} />)
      )}
    </div>
  );
}
