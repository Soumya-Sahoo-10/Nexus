import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const skills = [
  {
    name: "Java",
    progress: 90,
  },
  {
    name: "Spring Boot",
    progress: 82,
  },
  {
    name: "React",
    progress: 78,
  },
  {
    name: "SQL",
    progress: 75,
  },
  {
    name: "Docker",
    progress: 35,
  },
];

export default function SkillProgress() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Skill Progress</CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        {skills.map((skill) => (
          <div key={skill.name}>
            <div className="mb-2 flex justify-between text-sm">
              <span>{skill.name}</span>
              <span>{skill.progress}%</span>
            </div>

            <Progress value={skill.progress} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
