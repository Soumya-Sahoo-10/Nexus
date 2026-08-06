import { Button } from "@/components/ui/button";
import PageHeader from "@/components/ui/custom/PageHeader";
import ResumeScore from "@/components/resume/ResumeScore";
import StrengthCard from "@/components/resume/StrengthCard";
import SkillsCard from "@/components/resume/SkillsCard";
import { FileText, Upload } from "lucide-react";

export default function ResumePage() {
  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <PageHeader
          title="Resume Analysis"
          description="AI-powered insights from your latest uploaded resume."
          icon={<FileText className="h-8 w-8 text-blue-600" />}
        />

        <Button className="gap-2 rounded-xl">
          <Upload className="h-4 w-4" />
          Upload Resume
        </Button>

      </div>

      <ResumeScore />

      <div className="grid gap-6 xl:grid-cols-2">

        <StrengthCard />

        <SkillsCard />

      </div>

    </div>
  );
}