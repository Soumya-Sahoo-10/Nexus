import { ParsedResume } from "./types";

export interface ResumeAnalysis {
  resumeScore: number;
  atsScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

export function analyzeResume(resume: ParsedResume): ResumeAnalysis {
  let score = 0;

  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const suggestions: string[] = [];

  // Contact Information
  if (resume.email) {
    score += 10;
    strengths.push("Professional email detected.");
  } else {
    weaknesses.push("Email address missing.");
  }

  if (resume.phone) {
    score += 10;
  } else {
    weaknesses.push("Phone number missing.");
  }

  // Skills
  const skills = Array.isArray(resume.skills) ? resume.skills.length : 0;

  if (skills >= 8) {
    score += 20;
    strengths.push("Strong technical skill set.");
  } else {
    weaknesses.push("Add more technical skills.");
    suggestions.push("Include more relevant technologies.");
  }

  // Projects
  const projects = Array.isArray(resume.projects) ? resume.projects.length : 0;

  if (projects >= 2) {
    score += 20;
    strengths.push("Good project portfolio.");
  } else {
    weaknesses.push("More projects recommended.");
  }

  // Experience
  if (resume.experience.length > 20) {
    score += 20;
  } else {
    suggestions.push("Expand your experience section.");
  }

  // Education
  if (resume.education.length > 10) {
    score += 20;
  }

  return {
    resumeScore: score,
    atsScore: Math.min(score + 5, 100),
    strengths,
    weaknesses,
    suggestions,
  };
}
