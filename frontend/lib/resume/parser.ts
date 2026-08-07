export interface ParsedResume {
  name: string;
  email: string;
  phone: string;

  skills: string[];
  education: string[];
  experience: string[];
  projects: string[];
}
export function parseResume(text: string): ParsedResume {
  const cleanedText = text.replace(/\r/g, "").trim();

  const lines = cleanedText
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const name = lines[0] || "";

  const email =
    cleanedText.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/)?.[0] ||
    "";

  const phone = cleanedText.match(/(\+?\d{1,3}[\s-]?)?(\d{10})/)?.[0] || "";

  const getSection = (heading: string, nextHeadings: string[]) => {
    const lower = cleanedText.toLowerCase();

    const start = lower.indexOf(heading.toLowerCase());

    if (start === -1) return "";

    let end = cleanedText.length;

    for (const next of nextHeadings) {
      const idx = lower.indexOf(next.toLowerCase(), start + heading.length);

      if (idx !== -1 && idx < end) {
        end = idx;
      }
    }

    return cleanedText.substring(start + heading.length, end).trim();
  };
  function toList(section: string): string[] {
    return section
      .split("\n")
      .map((line) => line.replace(/^[-•*]\s*/, "").trim())
      .filter(Boolean);
  }

  return {
    name,
    email,
    phone,

    skills: toList(
      getSection("skills", [
        "projects",
        "education",
        "experience",
        "certifications",
        "achievements",
      ]),
    ),
    education: toList(
      getSection("education", [
        "skills",
        "projects",
        "experience",
        "certifications",
      ]),
    ),

    experience: toList(
      getSection("experience", [
        "projects",
        "skills",
        "education",
        "certifications",
      ]),
    ),

    projects: toList(
      getSection("projects", [
        "experience",
        "skills",
        "education",
        "certifications",
      ]),
    ),
  };
}
