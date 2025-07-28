import { Applicant } from './Applicant';

export interface Job {
  id?: string;
  title: string;
  salary: number;
  salaryType: 'per month' | 'per year';
  industry: string;
  location: string;
  type: 'WFH' | 'Offline' | 'Hybrid';
  experience: number;
  description: string;
  applicants: Applicant[]; // ✅ NEW FIELD
}
