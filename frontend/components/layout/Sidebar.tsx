"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  BarChart3,
  Sparkles,
  User,
  Settings,
} from "lucide-react";

const menu = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Resume",
    href: "/resume",
    icon: FileText,
  },
  {
    name: "Career",
    href: "/career",
    icon: Briefcase,
  },
  {
    name: "Skill Gap",
    href: "/skills",
    icon: BarChart3,
  },
  {
    name: "AI Suggestions",
    href: "/suggestions",
    icon: Sparkles,
  },
  {
    name: "Profile",
    href: "/profile",
    icon: User,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r bg-zinc-950 text-white">
      <div className="border-b p-6">
        <h1 className="text-3xl font-bold text-blue-500">NEXUS</h1>

        <p className="mt-1 text-sm text-zinc-400">AI Career Copilot</p>
      </div>

      <nav className="space-y-2 p-4">
        {menu.map((item) => {
          const Icon = item.icon;

          const active = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition

                ${active ? "bg-blue-600" : "hover:bg-zinc-800"}`}
            >
              <Icon size={20} />

              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
