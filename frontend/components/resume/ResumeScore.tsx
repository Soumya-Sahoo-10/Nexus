import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function ResumeScore() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Resume Analysis</CardTitle>
      </CardHeader>

      <CardContent className="space-y-8">
        <div>
          <div className="mb-2 flex justify-between">
            <span>Resume Score</span>
            <span className="font-bold">84%</span>
          </div>

          <Progress value={84} />
        </div>

        <div>
          <div className="mb-2 flex justify-between">
            <span>ATS Compatibility</span>
            <span className="font-bold">91%</span>
          </div>

          <Progress value={91} />
        </div>
      </CardContent>
    </Card>
  );
}
