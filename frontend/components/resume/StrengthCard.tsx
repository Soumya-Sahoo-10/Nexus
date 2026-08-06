import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const strengths = [
  "Strong Java Fundamentals",
  "Good Spring Boot Knowledge",
  "Full Stack Projects",
  "Problem Solving (DSA)",
];

export default function StrengthCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Strengths</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {strengths.map((item) => (
          <div key={item} className="flex items-center gap-3">
            <CheckCircle2 className="text-green-500" size={18} />

            <span>{item}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
