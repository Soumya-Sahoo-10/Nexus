"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ResumeData {
  fileName: string;
  status: string;
  createdAt: string;
}

export default function ResumeCard() {
  const [resume, setResume] = useState<ResumeData | null>(null);

  useEffect(() => {
    async function fetchResume() {
      const response = await fetch("/api/dashboard");

      if (!response.ok) return;

      const data = await response.json();

      setResume(data.resume);
    }

    fetchResume();
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Latest Resume</CardTitle>
      </CardHeader>

      <CardContent>
        {!resume ? (
          <p className="text-muted-foreground">No resume uploaded yet.</p>
        ) : (
          <>
            <h3 className="font-semibold">
              {resume.fileName.replace(/^[^-]+-/, "")}
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Uploaded {new Date(resume.createdAt).toLocaleDateString()}
            </p>

            <div className="mt-6 rounded-lg bg-blue-50 p-4 dark:bg-zinc-800">
              Status: {resume.status}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
