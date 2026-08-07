export interface ParsedResume {
  name?: string;
  email?: string;
  phone?: string;

  skills: string[];
  education: string[];
  experience: string[];
  projects: string[];
}
