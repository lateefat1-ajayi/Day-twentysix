import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center p-10 space-y-6">
      <h2 className="text-3xl font-bold text-blue-700">Welcome to PassMint</h2>
      <p className="text-gray-600 max-w-xl mx-auto">
        Create ultra-secure passwords in seconds. Save them for later, and keep
        your accounts protected.
      </p>
      <Link
        to="/generate"
        className="bg-blue-600 text-white px-6 py-3 rounded hover:-translate-y-0.5 transition inline-block"
      >
        Get Started
      </Link>
    </div>
  );
}
