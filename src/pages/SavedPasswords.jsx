import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function SavedPasswords() {
  const [passwords, setPasswords] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("passwords")) || [];
    setPasswords(stored);
  }, []);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const handleDelete = (id) => {
    const updated = passwords.filter((p) => p.id !== id);
    setPasswords(updated);
    localStorage.setItem("passwords", JSON.stringify(updated));
    toast.success("Password deleted.");
  };

  const handleClearAll = () => {
    if (confirm("Clear all saved passwords?")) {
      localStorage.removeItem("passwords");
      setPasswords([]);
      toast.success("All passwords cleared.");
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-blue-700">Saved Passwords</h2>
        {passwords.length > 0 && (
          <button
            onClick={handleClearAll}
            className="text-red-600 hover:underline text-sm"
          >
            Clear All
          </button>
        )}
      </div>

      {passwords.length === 0 ? (
        <p className="text-gray-500 text-center">No saved passwords yet.</p>
      ) : (
        <ul className="grid gap-4">
          {passwords.map((item) => (
            <li
              key={item.id}
              className="p-4 bg-white border rounded shadow flex justify-between items-center"
            >
              <code className="break-all font-mono text-sm">{item.pass}</code>
              <div className="flex gap-2">
                <button
                  onClick={() => handleCopy(item.pass)}
                  className="bg-green-600 text-white text-xs px-3 py-1 rounded hover:-translate-y-0.5 transition"
                >
                  Copy
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-600 text-white text-xs px-3 py-1 rounded hover:-translate-y-0.5 transition"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
