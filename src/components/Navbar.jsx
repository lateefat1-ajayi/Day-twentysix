import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  const linkStyle = (path) =>
    `px-4 py-2 rounded hover:-translate-y-0.5 transition ${
      pathname === path ? "bg-blue-600 text-white" : "bg-gray-200"
    }`;

  return (
    <nav className="flex justify-between items-center p-4 shadow bg-white sticky top-0 z-10">
      <h1 className="text-lg font-bold text-blue-700">🔐 PassMint</h1>
      <div className="flex gap-2">
        <Link to="/" className={linkStyle("/")}>Home</Link>
        <Link to="/generate" className={linkStyle("/generate")}>Generate</Link>
        <Link to="/saved" className={linkStyle("/saved")}>Saved</Link>
      </div>
    </nav>
  );
}
