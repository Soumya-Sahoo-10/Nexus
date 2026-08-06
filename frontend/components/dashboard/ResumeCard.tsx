import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, FileText, Sparkles } from "lucide-react";

export default function ResumeCard() {
  return (
    <Card className="rounded-2xl shadow-sm transition-all duration-300 hover:shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2 text-xl">
          <FileText className="h-5 w-5 text-blue-600" />
          Latest Resume
        </CardTitle>

        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
          Parsed
        </Badge>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="rounded-xl border bg-slate-50 p-4">
          <h3 className="truncate text-lg font-semibold">Resume_V2.pdf</h3>

          <p className="mt-1 text-sm text-muted-foreground">Uploaded Today</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border p-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Pages
            </p>

            <p className="mt-2 text-xl font-bold">2</p>
          </div>

          <div className="rounded-xl border p-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              File Size
            </p>

            <p className="mt-2 text-xl font-bold">142 KB</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />

          <div>
            <p className="font-medium text-emerald-700">
              Resume parsed successfully
            </p>

            <p className="text-sm text-emerald-600">Ready for AI analysis.</p>
          </div>
        </div>

        <Button className="w-full gap-2">
          <Sparkles className="h-4 w-4" />
          Analyze Again
        </Button>
      </CardContent>
    </Card>
  );
}
