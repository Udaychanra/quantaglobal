
import React, { useState, useMemo } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './views/DashboardView';
import ClientsView from './views/ClientsView';
import JobsView from './views/JobsView';
import CandidatesView from './views/CandidatesView';
import JobDetailView from './views/JobDetailView';
import { Client, Job, Candidate, UserRole, ClientStatus, JobStatus } from './types';

const App: React.FC = () => {
  // Mock Data State
  const [clients, setClients] = useState<Client[]>([
    { id: 'c1', name: 'TechNova Solutions', industry: 'Software', contactName: 'Elena Gilbert', contactEmail: 'elena@technova.io', status: ClientStatus.ACTIVE, notes: 'Key account since 2022.', createdAt: '2023-01-10' },
    { id: 'c2', name: 'Global Logistics Corp', industry: 'Logistics', contactName: 'Mark Ronson', contactEmail: 'm.ronson@glc.com', status: ClientStatus.ACTIVE, notes: 'Hiring heavily for expansion.', createdAt: '2023-05-15' },
    { id: 'c3', name: 'Apex Finance', industry: 'Banking', contactName: 'Sarah Wu', contactEmail: 'swu@apex.fin', status: ClientStatus.PROSPECT, notes: 'Negotiating MSAs.', createdAt: '2024-02-01' },
  ]);

  const [jobs, setJobs] = useState<Job[]>([
    { id: 'j1', clientId: 'c1', title: 'Senior React Developer', description: 'Looking for experts in React 18+ and Tailwind.', salaryRange: '$120k - $160k', location: 'Remote', status: JobStatus.OPEN, recruiterId: 'u2', createdAt: '2024-03-01' },
    { id: 'j2', clientId: 'c2', title: 'Operations Manager', description: 'Experience in warehouse automation preferred.', salaryRange: '$90k - $110k', location: 'Chicago, IL', status: JobStatus.OPEN, recruiterId: 'u2', createdAt: '2024-03-05' },
    { id: 'j3', clientId: 'c1', title: 'Product Designer', description: 'Figma proficiency and B2B SaaS experience.', salaryRange: '$100k - $130k', location: 'San Francisco, CA', status: JobStatus.ON_HOLD, recruiterId: 'u2', createdAt: '2024-02-20' },
  ]);

  const [candidates, setCandidates] = useState<Candidate[]>([
    { id: 'can1', jobId: 'j1', name: 'Jordan Belfort', email: 'jordan@sales.com', phone: '555-0101', stageIndex: 3, source: 'LinkedIn', notes: 'Strong technical skills, lacks leadership exp.', updatedAt: '2024-03-10' },
    { id: 'can2', jobId: 'j1', name: 'Emily Blunt', email: 'emily@talent.net', phone: '555-0202', stageIndex: 8, source: 'Referral', notes: 'Perfect fit. High interest.', updatedAt: '2024-03-12' },
    { id: 'can3', jobId: 'j2', name: 'Robert Downey', email: 'rdj@iron.com', phone: '555-0303', stageIndex: 1, source: 'Indeed', notes: 'Good experience, but relocation required.', updatedAt: '2024-03-11' },
  ]);

  const [currentUser] = useState({ id: 'u1', name: 'Alex Thompson', role: UserRole.ADMIN });

  // Handlers
  const addClient = (client: Client) => setClients([...clients, client]);
  const addJob = (job: Job) => setJobs([...jobs, job]);
  const addCandidate = (candidate: Candidate) => setCandidates([...candidates, candidate]);
  
  const updateCandidateStage = (candidateId: string, stageIndex: number) => {
    setCandidates(prev => prev.map(c => 
      c.id === candidateId ? { ...c, stageIndex, updatedAt: new Date().toISOString().split('T')[0] } : c
    ));
  };

  return (
    <HashRouter>
      <div className="flex h-screen overflow-hidden">
        <Sidebar userRole={currentUser.role} />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header user={currentUser} />
          
          <main className="flex-1 overflow-y-auto p-6 bg-slate-50">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route 
                path="/dashboard" 
                element={<DashboardView clients={clients} jobs={jobs} candidates={candidates} />} 
              />
              <Route 
                path="/clients" 
                element={<ClientsView clients={clients} onAdd={addClient} />} 
              />
              <Route 
                path="/jobs" 
                element={<JobsView jobs={jobs} clients={clients} onAdd={addJob} />} 
              />
              <Route 
                path="/jobs/:jobId" 
                element={<JobDetailView jobs={jobs} clients={clients} candidates={candidates} onUpdateStage={updateCandidateStage} />} 
              />
              <Route 
                path="/candidates" 
                element={<CandidatesView candidates={candidates} jobs={jobs} onAdd={addCandidate} onUpdateStage={updateCandidateStage} />} 
              />
            </Routes>
          </main>
        </div>
      </div>
    </HashRouter>
  );
};

export default App;
