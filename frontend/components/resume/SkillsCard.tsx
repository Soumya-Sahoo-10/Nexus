import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const skills = [
  "Java",
  "Spring Boot",
  "React",
  "TypeScript",
  "Next.js",
  "MySQL",
  "PostgreSQL",
  "Git",
];

export default function SkillsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Detected Skills</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <Badge key={skill} className="px-3 py-1 text-sm">
            {skill}
          </Badge>
        ))}
      </CardContent>
    </Card>
  );
}
