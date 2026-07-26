"use client";
import Link from "next/link";
import { useState } from "react";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <nav className="flex justify-between items-center p-6 border-b">
        <h2 className="text-2xl font-bold">Nexus</h2>

        <div className="hidden md:flex gap-6 items-center">
          <Link href="/">Home</Link>
          <Link href="/resume-analysis">Resume Analysis</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link
            href="/login"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            Login
          </Link>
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
          <Link href="/">Home</Link>
          <Link href="/resume-analysis">Resume Analysis</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link
            href="/login"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            Login
          </Link>
        </div>
      )}
    </>
  );
}
