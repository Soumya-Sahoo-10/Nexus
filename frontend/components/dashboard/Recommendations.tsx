import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

const recommendations = [
  "Learn Docker to improve Backend profile",
  "Add one Spring Boot project",
  "Practice System Design",
  "Improve Resume ATS Score",
];

export default function Recommendations() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2">
        <Sparkles className="text-yellow-500" size={20} />
        <CardTitle>AI Recommendations</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {recommendations.map((item) => (
          <div
            key={item}
            className="rounded-lg border p-3 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-900"
          >
            {item}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
