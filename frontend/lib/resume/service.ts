import prisma from "@/lib/prisma";
import { ParsedResume } from "./types";

interface SaveResumeParams {
  userId: string;
  fileName: string;
  fileUrl: string;
  extractedText: string;
  parsedResume: ParsedResume;
  resumeScore: number;

  atsScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

export async function saveResume({
  userId,
  fileName,
  fileUrl,
  extractedText,
  parsedResume,
  resumeScore,
  atsScore,
  strengths,
  weaknesses,
  suggestions,
}: SaveResumeParams) {
  return prisma.resume.create({
    data: {
      userId,

      fileName,
      fileUrl,

      extractedText,

      skills: parsedResume.skills,

      education: parsedResume.education,

      experience: parsedResume.experience,

      projects: parsedResume.projects,
      resumeScore,

      atsScore,

      strengths,

      weaknesses,

      suggestions,

      status: "COMPLETED",
    },
  });
}

export async function getLatestResume(userId: string) {
  return prisma.resume.findFirst({
    where: {
      userId,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}
