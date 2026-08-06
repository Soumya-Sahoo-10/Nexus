import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BriefcaseBusiness } from "lucide-react";

const careers = [
  {
    role: "Backend Developer",
    match: 91,
  },
  {
    role: "Full Stack Developer",
    match: 88,
  },
  {
    role: "Software Engineer",
    match: 84,
  },
];

export default function CareerMatches() {
  return (
    <Card className="rounded-2xl shadow-sm transition-all duration-300 hover:shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-2 text-xl">
            <BriefcaseBusiness className="h-5 w-5 text-blue-600" />
            Career Matches
          </CardTitle>

          <p className="mt-1 text-sm text-muted-foreground">
            Roles best suited for your current resume.
          </p>
        </div>

        <Badge variant="secondary">Top 3</Badge>
      </CardHeader>

      <CardContent className="space-y-6">
        {careers.map((career) => (
          <div key={career.role} className="space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{career.role}</h3>

                <p className="text-sm text-muted-foreground">Resume Match</p>
              </div>

              <span className="text-lg font-bold text-blue-600">
                {career.match}%
              </span>
            </div>

            <Progress value={career.match} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
