"use client";

import { Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b bg-white px-8 dark:bg-zinc-950">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-zinc-500">
          Welcome back! Here's your career overview.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-lg border px-3 py-2">
          <Search size={18} className="text-zinc-500" />
          <input
            placeholder="Search..."
            className="bg-transparent outline-none"
          />
        </div>

        <button className="rounded-lg border p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
          <Bell size={20} />
        </button>

        <Avatar>
          <AvatarFallback>SS</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
