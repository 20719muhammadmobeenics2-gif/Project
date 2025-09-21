import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-blue-600 text-white">
      <div className="font-bold text-xl">
        <Link to="/">Community AI Forum</Link>
      </div>
      <div className="space-x-4">
        <Link to="/" className="hover:underline">
          Home
        </Link>
        <Link to="/feed" className="hover:underline">
          Feed
        </Link>
        <Link to="/leaderboard" className="hover:underline">
          Leaderboard
        </Link>
        <Link to="/profile" className="hover:underline">
          Profile
        </Link>
        <Link to="/login" className="hover:underline">
          Login
        </Link>
        <Link to="/register" className="hover:underline">
          Register
        </Link>
      </div>
    </nav>
  );
}
