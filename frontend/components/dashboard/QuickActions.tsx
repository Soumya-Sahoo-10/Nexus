import { Button } from "@/components/ui/button";

export default function QuickActions() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button>Upload Resume</Button>

      <Button variant="secondary">Analyze Resume</Button>

      <Button variant="secondary">Career Match</Button>

      <Button variant="secondary">AI Suggestions</Button>
    </div>
  );
}
