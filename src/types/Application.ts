export type ApplicationStatus =
  | 'Interested'
  | 'Preparing'
  | 'Submitted'
  | 'Accepted'
  | 'Rejected'
  | 'Withdrawn';

export interface ScholarshipApplication {
  id: string;
  scholarshipId: string;
  status: ApplicationStatus;
  notes: string;
  appliedAt: string | null;
  createdAt: string;
}
