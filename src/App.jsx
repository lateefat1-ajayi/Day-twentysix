import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import GeneratePassword from "./pages/GeneratePassword";
import SavedPasswords from "./pages/SavedPasswords";
import { ToastContainer } from "react-toastify";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/generate" element={<GeneratePassword />} />
        <Route path="/saved" element={<SavedPasswords />} />
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  );
}
