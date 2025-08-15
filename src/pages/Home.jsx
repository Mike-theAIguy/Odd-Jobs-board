import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-8 bg-white">
      <Link
        to="/post"
        className="bg-green-500 hover:bg-green-600 text-white text-2xl font-bold px-16 py-6 rounded-full shadow-lg transform hover:scale-105 transition"
      >
        Post
      </Link>
      <Link
        to="/board"
        className="bg-blue-500 hover:bg-blue-600 text-white text-2xl font-bold px-12 py-6 rounded-full shadow-lg transform hover:scale-105 transition"
      >
        The Board
      </Link>
    </div>
  );
}
