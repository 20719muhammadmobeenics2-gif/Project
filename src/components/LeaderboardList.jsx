import React from "react";
import UserAvatar from "./UserAvatar";

export default function LeaderboardList({ users }) {
  if (!users || users.length === 0) return <div>No users yet.</div>;
  return (
    <div className="bg-white rounded shadow border border-gray-200 p-4">
      <h2 className="text-xl font-bold mb-4">Leaderboard</h2>
      <ol className="space-y-3">
        {users.map((user, idx) => (
          <li
            key={user._id}
            className="flex items-center gap-4 p-2 border-b last:border-b-0"
          >
            <span className="font-bold text-lg w-6 text-right">{idx + 1}.</span>
            <UserAvatar src={user.avatar} alt={user.username} size={8} />
            <span className="flex-1 font-semibold">{user.username}</span>
            <span className="text-blue-600 font-bold">{user.score}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
