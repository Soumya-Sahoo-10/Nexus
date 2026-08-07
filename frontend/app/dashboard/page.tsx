import Hero from "@/components/dashboard/Hero";
import StatsGrid from "@/components/dashboard/StatsGrid";
import CareerMatches from "@/components/dashboard/CareerMatches";
import ResumeCard from "@/components/dashboard/ResumeCard";
import QuickActions from "@/components/dashboard/QuickActions";
import SkillProgress from "@/components/dashboard/SkillProgress";
import Recommendations from "@/components/dashboard/Recommendations";
import AnalysisCard from "@/components/dashboard/AnalysisCard";
export default function Dashboard() {
  return (
    <div className="space-y-8">
      <Hero />
      <StatsGrid />
      <div className="grid gap-8 lg:grid-cols-2">
        <CareerMatches />
        <ResumeCard />
      </div>
      <QuickActions />
      <div className="grid gap-8 lg:grid-cols-2">
        <AnalysisCard />

        <Recommendations />
      </div>{" "}
    </div>
  );
}
