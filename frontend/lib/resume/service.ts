import { prisma } from "@/lib/prisma";

interface SaveResumeParams {
  userId: string;
  fileName: string;
  fileUrl: string;
  extractedText: string;
  parsedResume: {
    skills: unknown;
    education: unknown;
    experience: unknown;
    projects: unknown;
  };
}

export async function saveResume({
  userId,
  fileName,
  fileUrl,
  extractedText,
  parsedResume,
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
