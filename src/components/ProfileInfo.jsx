import React from "react";
import UserAvatar from "./UserAvatar";

export default function ProfileInfo({ user }) {
  if (!user) return null;
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded shadow border border-gray-200">
      <UserAvatar src={user.avatar} alt={user.username} size={12} />
      <div>
        <div className="font-bold text-lg">{user.username}</div>
        <div className="text-gray-600 text-sm mb-1">{user.bio}</div>
        <div className="text-blue-600 font-semibold">Score: {user.score}</div>
      </div>
    </div>
  );
}
