"use client";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-200 bg-white/90 px-8 py-5 backdrop-blur-md">
        <h2 className="text-3xl font-extrabold tracking-tight text-blue-600">
          NEXUS
        </h2>
        <div className="hidden md:flex gap-6 items-center">
          <Link
            href="/"
            className="text-slate-700 transition-colors hover:text-blue-600"
          >
            Home
          </Link>
          <Link
            href="/"
            className="text-slate-700 transition-colors hover:text-blue-600"
          >
            Features
          </Link>
          <Link
            href="/"
            className="text-slate-700 transition-colors hover:text-blue-600"
          >
            About
          </Link>
          <Link
            href="/"
            className="text-slate-700 transition-colors hover:text-blue-600"
          >
            Contact
          </Link>
          <Link href="/contact">Contact</Link>
          <Link
            href="/login"
            className="rounded-xl bg-blue-600 px-5 py-2 font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg"
          >
            Login
          </Link>
        </div>
        <button
          className="block md:hidden text-slate-800 hover:text-blue-600 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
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
