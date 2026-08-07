import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const resume = await prisma.resume.findFirst({
      orderBy: {
        createdAt: "desc",
      },
    });

    if (!resume) {
      return NextResponse.json({
        resume: null,
        stats: null,
      });
    }

    const skills = Array.isArray(resume.skills) ? resume.skills.length : 0;

    const projects = Array.isArray(resume.projects)
      ? resume.projects.length
      : 0;

    const resumeScore = resume.resumeScore ?? 84;

    const atsScore = resume.atsScore ?? 91;
    return NextResponse.json({
      resume,

      stats: {
        resumeScore: resume.resumeScore ?? 0,
        atsScore: resume.atsScore ?? 0,
        skills: Array.isArray(resume.skills) ? resume.skills.length : 0,
        projects: Array.isArray(resume.projects) ? resume.projects.length : 0,
      },

      analysis: {
        strengths: resume.strengths ?? [],
        weaknesses: resume.weaknesses ?? [],
        suggestions: resume.suggestions ?? [],
      },
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to load dashboard.",
      },
      {
        status: 500,
      },
    );
  }
}
