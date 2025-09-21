import React from "react";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <h1 className="text-4xl font-bold mb-4 text-blue-700">
        Welcome to the Community AI Forum
      </h1>
      <p className="text-lg text-gray-700 mb-6 max-w-xl">
        Connect, share, and learn with fellow developers! Post questions, share
        knowledge, vote on content, and climb the leaderboard. Try our AI
        helpers for summarizing discussions and generating post drafts.
      </p>
      <div className="flex gap-4">
        <a
          href="/register"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Get Started
        </a>
        <a
          href="/feed"
          className="bg-gray-200 text-blue-700 px-6 py-2 rounded hover:bg-gray-300"
        >
          Browse Feed
        </a>
      </div>
    </div>
  );
}
