
export const RECRUITMENT_STAGES = [
  'Profile Received',
  'Shortlisted',
  'Client Submission',
  'Interview Scheduled',
  'Interview Completed',
  'Feedback',
  'Offer Released',
  'Offer Accepted',
  'Joined'
];

export const STAGE_COLORS: Record<number, string> = {
  0: 'bg-slate-100 text-slate-700',
  1: 'bg-blue-100 text-blue-700',
  2: 'bg-indigo-100 text-indigo-700',
  3: 'bg-purple-100 text-purple-700',
  4: 'bg-pink-100 text-pink-700',
  5: 'bg-orange-100 text-orange-700',
  6: 'bg-yellow-100 text-yellow-700',
  7: 'bg-teal-100 text-teal-700',
  8: 'bg-green-100 text-green-700',
};

export const MOCK_USERS = [
  { id: 'u1', name: 'Alex Thompson', email: 'alex@quanta.global', role: 'Admin' },
  { id: 'u2', name: 'Sarah Miller', email: 'sarah@quanta.global', role: 'Recruiter' },
  { id: 'u3', name: 'James Wilson', email: 'james@quanta.global', role: 'Account Manager' },
];
