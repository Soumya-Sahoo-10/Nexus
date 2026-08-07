"use client";

import { useEffect, useState } from "react";
import { Award, Briefcase, FileText, FolderGit2 } from "lucide-react";
import StatsCard from "./StatsCard";

interface DashboardStats {
  resumeScore: number;
  atsScore: number;
  skills: number;
  projects: number;
}

export default function StatsGrid() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    async function loadStats() {
      const response = await fetch("/api/dashboard");

      if (!response.ok) return;

      const data = await response.json();

      setStats(data.stats);
    }

    loadStats();
  }, []);

  if (!stats) {
    return (
      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <p className="text-muted-foreground">Loading dashboard...</p>
      </section>
    );
  }

  const cards = [
    {
      title: "Resume Score",
      value: `${stats.resumeScore}%`,
      subtitle: "Resume Quality",
      trend: "AI Generated",
      icon: Award,
    },
    {
      title: "Career Match",
      value: `${stats.atsScore}%`,
      subtitle: "ATS Compatibility",
      trend: "Based on Resume",
      icon: Briefcase,
    },
    {
      title: "Skills",
      value: stats.skills.toString(),
      subtitle: "Detected Skills",
      trend: "Parsed from Resume",
      icon: FileText,
    },
    {
      title: "Projects",
      value: stats.projects.toString(),
      subtitle: "Portfolio Projects",
      trend: "Parsed from Resume",
      icon: FolderGit2,
    },
  ];

  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <StatsCard
          key={card.title}
          title={card.title}
          value={card.value}
          subtitle={card.subtitle}
          trend={card.trend}
          icon={card.icon}
        />
      ))}
    </section>
  );
}
