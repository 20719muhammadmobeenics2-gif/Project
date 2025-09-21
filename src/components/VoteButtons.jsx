import { useState } from "react";

export default function VoteButtons({ upvotes = 0, downvotes = 0 }) {
  const [up, setUp] = useState(upvotes);
  const [down, setDown] = useState(downvotes);
  const [voted, setVoted] = useState(null); // "up", "down", or null

  const handleUpvote = () => {
    if (voted === "up") return; // already upvoted
    if (voted === "down") {
      setDown(down - 1); // remove old downvote
    }
    setUp(up + 1);
    setVoted("up");
  };

  const handleDownvote = () => {
    if (voted === "down") return; // already downvoted
    if (voted === "up") {
      setUp(up - 1); // remove old upvote
    }
    setDown(down + 1);
    setVoted("down");
  };

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={handleUpvote}
        className={`flex items-center gap-1 px-2 py-1 rounded ${
          voted === "up"
            ? "bg-green-500 text-white"
            : "bg-green-100 text-green-700 hover:bg-green-200"
        }`}
      >
        👍 {up}
      </button>

      <button
        onClick={handleDownvote}
        className={`flex items-center gap-1 px-2 py-1 rounded ${
          voted === "down"
            ? "bg-red-500 text-white"
            : "bg-red-100 text-red-700 hover:bg-red-200"
        }`}
      >
        👎 {down}
      </button>
    </div>
  );
}
