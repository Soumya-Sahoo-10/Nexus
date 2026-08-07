"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, AlertTriangle, Lightbulb } from "lucide-react";

interface Analysis {
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

export default function AnalysisCard() {
  const [analysis, setAnalysis] = useState<Analysis | null>(null);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/dashboard");

      if (!res.ok) return;

      const data = await res.json();

      setAnalysis(data.analysis);
    }

    load();
  }, []);

  if (!analysis) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>AI Resume Analysis</CardTitle>
        </CardHeader>

        <CardContent>Loading...</CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle>🧠 AI Resume Analysis</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div>
          <h3 className="mb-3 flex items-center gap-2 font-semibold text-green-600">
            <CheckCircle2 size={18} />
            Strengths
          </h3>

          <ul className="space-y-2">
            {analysis.strengths.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 flex items-center gap-2 font-semibold text-yellow-600">
            <AlertTriangle size={18} />
            Weaknesses
          </h3>

          <ul className="space-y-2">
            {analysis.weaknesses.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 flex items-center gap-2 font-semibold text-blue-600">
            <Lightbulb size={18} />
            Suggestions
          </h3>

          <ul className="space-y-2">
            {analysis.suggestions.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
