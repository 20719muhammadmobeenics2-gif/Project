import React from "react";
import LeaderboardList from "../components/LeaderboardList";

const mockUsers = [
  {
    _id: "1",
    username: "Alice",
    avatar: "https://ui-avatars.com/api/?name=Alice",
    score: 120,
  },
  {
    _id: "2",
    username: "Bob",
    avatar: "https://ui-avatars.com/api/?name=Bob",
    score: 98,
  },
  {
    _id: "3",
    username: "Charlie",
    avatar: "https://ui-avatars.com/api/?name=Charlie",
    score: 75,
  },
];

export default function LeaderboardPage() {
  return (
    <div>
      <LeaderboardList users={mockUsers} />
    </div>
  );
}
