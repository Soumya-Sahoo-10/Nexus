"use client";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

import UploadResumeDialog from "@/components/resume/UploadResumeDialog";
interface HeroProps {
  onUploadSuccess: () => void;
}
export default function Hero({ onUploadSuccess }: HeroProps) {
  return (
    <section className="overflow-hidden rounded-3xl border bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-8 text-white shadow-lg">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-blue-300">
            AI Career Copilot
          </p>

          <h1 className="text-4xl font-bold leading-tight lg:text-5xl">
            Welcome back 👋
          </h1>

          <p className="mt-5 text-lg text-slate-300">
            Your resume is currently{" "}
            <span className="font-semibold text-white">84% optimized</span> for
            a Backend Developer role.
          </p>

          <p className="mt-2 text-slate-400">
            Keep improving your profile to unlock better career matches.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <UploadResumeDialog onUploadSuccess={onUploadSuccess} />

          <Button size="lg" variant="secondary" className="gap-2">
            Analyze Resume
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
