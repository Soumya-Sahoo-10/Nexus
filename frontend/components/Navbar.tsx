"use client";
import { useState } from "react";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <nav className="flex justify-between items-center p-6 border-b">
        <h2 className="text-2xl font-bold">Nexus</h2>

        <div className="hidden md:flex gap-6 items-center">
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">About</a>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300">
            Login
          </button>
        </div>

        <button
          className="block md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 p-6 border-b">
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">About</a>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
            Login
          </button>
        </div>
      )}
    </>
  );
}
