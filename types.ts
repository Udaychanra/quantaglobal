
export enum UserRole {
  ADMIN = 'Admin',
  RECRUITER = 'Recruiter',
  ACCOUNT_MANAGER = 'Account Manager'
}

export enum ClientStatus {
  ACTIVE = 'Active',
  INACTIVE = 'Inactive',
  PROSPECT = 'Prospect'
}

export enum JobStatus {
  OPEN = 'Open',
  CLOSED = 'Closed',
  ON_HOLD = 'On Hold'
}

export interface Client {
  id: string;
  name: string;
  industry: string;
  contactName: string;
  contactEmail: string;
  status: ClientStatus;
  notes: string;
  createdAt: string;
}

export interface Job {
  id: string;
  clientId: string;
  title: string;
  description: string;
  salaryRange: string;
  location: string;
  status: JobStatus;
  recruiterId: string;
  createdAt: string;
}

export interface Candidate {
  id: string;
  jobId: string;
  name: string;
  email: string;
  phone: string;
  stageIndex: number; // 0 to 8 based on RECRUITMENT_STAGES
  source: string;
  notes: string;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}
