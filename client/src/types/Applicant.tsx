export interface Applicant {
  fullName: string;
  email: string;
  phone: string;
  resumeUrl: string; // Store Firebase URL or other storage link
  appliedAt: string; // ISO date string like new Date().toISOString()
}
