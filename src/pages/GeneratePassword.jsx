import { useState } from "react";
import { toast } from "react-toastify";

export default function GeneratePassword() {
  const [length, setLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    let chars = "";
    if (includeUppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLowercase) chars += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) chars += "0123456789";
    if (includeSymbols) chars += "!@#$%^&*()_-+=<>?/{}[]|";

    if (!chars) {
      toast.error("Select at least one option!");
      return;
    }

    let pass = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      pass += chars[randomIndex];
    }

    setPassword(pass);

    // Save to localStorage
    const stored = JSON.parse(localStorage.getItem("passwords")) || [];
    localStorage.setItem("passwords", JSON.stringify([{ id: Date.now(), pass }, ...stored]));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(password);
    toast.success("Password copied!");
  };

  return (
    <div className="max-w-xl mx-auto p-8 space-y-6">
      <h2 className="text-2xl font-bold text-blue-700">Generate a Password</h2>

      <div className="space-y-4">
        <label className="block">
          Length: {length}
          <input
            type="range"
            min="6"
            max="32"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full"
          />
        </label>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeUppercase}
              onChange={(e) => setIncludeUppercase(e.target.checked)}
            />
            Uppercase
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeLowercase}
              onChange={(e) => setIncludeLowercase(e.target.checked)}
            />
            Lowercase
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
            />
            Numbers
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
            />
            Symbols
          </label>
        </div>

        <button
          onClick={generatePassword}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:-translate-y-0.5 transition"
        >
          Generate Password
        </button>

        {password && (
          <div className="border p-4 rounded bg-gray-100 flex justify-between items-center">
            <code className="font-mono text-sm break-all">{password}</code>
            <button
              onClick={handleCopy}
              className="text-sm bg-green-600 text-white px-3 py-1 rounded hover:-translate-y-0.5 transition"
            >
              Copy
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
