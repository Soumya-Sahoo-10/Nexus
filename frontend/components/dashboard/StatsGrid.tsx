import { Award, Briefcase, FileText, FolderGit2 } from "lucide-react";

import StatsCard from "./StatsCard";

const stats = [
  {
    title: "Resume Score",
    value: "84%",
    subtitle: "Excellent Progress",
    trend: "+5% from last upload",
    icon: Award,
  },
  {
    title: "Career Match",
    value: "91%",
    subtitle: "Backend Developer",
    trend: "+2 new matches",
    icon: Briefcase,
  },
  {
    title: "Skills",
    value: "18",
    subtitle: "Detected Skills",
    trend: "+3 recently added",
    icon: FileText,
  },
  {
    title: "Projects",
    value: "6",
    subtitle: "Portfolio Ready",
    trend: "+1 new project",
    icon: FolderGit2,
  },
];

export default function StatsGrid() {
  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatsCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          subtitle={stat.subtitle}
          trend={stat.trend}
          icon={stat.icon}
        />
      ))}
    </section>
  );
}
