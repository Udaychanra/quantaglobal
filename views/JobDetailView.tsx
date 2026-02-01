
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ChevronLeft, 
  MapPin, 
  Calendar, 
  UserPlus, 
  CheckCircle2, 
  Circle, 
  Info,
  Sparkles,
  Loader2
} from 'lucide-react';
import { Job, Client, Candidate } from '../types';
import { RECRUITMENT_STAGES, STAGE_COLORS } from '../constants';
import { generateCandidateSummary } from '../services/geminiService';

interface JobDetailProps {
  jobs: Job[];
  clients: Client[];
  candidates: Candidate[];
  onUpdateStage: (id: string, stage: number) => void;
}

const JobDetailView: React.FC<JobDetailProps> = ({ jobs, clients, candidates, onUpdateStage }) => {
  const { jobId } = useParams();
  const job = jobs.find(j => j.id === jobId);
  const client = clients.find(c => c?.id === job?.clientId);
  const jobCandidates = candidates.filter(c => c.jobId === jobId);
  
  const [aiLoading, setAiLoading] = useState<string | null>(null);
  const [aiSummaries, setAiSummaries] = useState<Record<string, string>>({});

  if (!job) return <div>Job not found</div>;

  const handleGenerateSummary = async (candidate: Candidate) => {
    setAiLoading(candidate.id);
    const summary = await generateCandidateSummary(candidate.name, candidate.notes);
    setAiSummaries(prev => ({ ...prev, [candidate.id]: summary }));
    setAiLoading(null);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
      <Link to="/jobs" className="inline-flex items-center text-sm text-slate-500 hover:text-blue-600 transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" />
        Back to Jobs
      </Link>

      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-3xl font-extrabold text-slate-900">{job.title}</h1>
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-bold uppercase tracking-wider">{job.status}</span>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-slate-500 font-medium">
              <div className="flex items-center"><MapPin className="w-4 h-4 mr-1.5 text-slate-400" /> {job.location}</div>
              <div className="flex items-center"><Calendar className="w-4 h-4 mr-1.5 text-slate-400" /> Posted {job.createdAt}</div>
              <div className="flex items-center font-bold text-blue-600 underline decoration-blue-200 cursor-pointer">{client?.name}</div>
            </div>
          </div>
          <button className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
            <UserPlus className="w-5 h-5" />
            <span>Add Candidate</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center">
                <Info className="w-4 h-4 mr-2 text-blue-500" />
                Quick Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Total Applicants</span>
                  <span className="font-bold text-slate-900">{jobCandidates.length}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Avg. Stage</span>
                  <span className="font-bold text-slate-900">
                    {Math.round(jobCandidates.reduce((acc, c) => acc + c.stageIndex, 0) / (jobCandidates.length || 1))}
                  </span>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-2">Salary Budget</p>
                  <p className="text-sm font-bold text-slate-900">{job.salaryRange}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
              Active Pipeline
              <span className="ml-3 px-2 py-0.5 bg-blue-50 text-blue-600 text-xs rounded-full">{jobCandidates.length} Candidates</span>
            </h3>
            
            <div className="space-y-4">
              {jobCandidates.map((candidate) => (
                <div key={candidate.id} className="bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-slate-300 transition-all overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mr-4">
                          {candidate.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-slate-900">{candidate.name}</h4>
                          <p className="text-xs text-slate-500">{candidate.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => handleGenerateSummary(candidate)}
                          disabled={aiLoading === candidate.id}
                          className="flex items-center space-x-1 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-100 transition-colors"
                        >
                          {aiLoading === candidate.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                          <span>AI Summary</span>
                        </button>
                      </div>
                    </div>

                    {aiSummaries[candidate.id] && (
                      <div className="mb-6 p-4 bg-indigo-50/50 rounded-xl border border-indigo-100 text-sm text-indigo-900 italic">
                        "{aiSummaries[candidate.id]}"
                      </div>
                    )}

                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                        <span>Recruitment Workflow Progress</span>
                        <span className="text-blue-600">{Math.round(((candidate.stageIndex + 1) / RECRUITMENT_STAGES.length) * 100)}%</span>
                      </div>
                      
                      <div className="grid grid-cols-9 gap-1 h-2 mb-4">
                        {RECRUITMENT_STAGES.map((_, i) => (
                          <div 
                            key={i} 
                            className={`rounded-full h-full transition-all duration-500 ${
                              i <= candidate.stageIndex ? STAGE_COLORS[candidate.stageIndex].split(' ')[0] : 'bg-slate-100'
                            }`}
                          ></div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {RECRUITMENT_STAGES.map((stage, idx) => (
                          <button
                            key={stage}
                            onClick={() => onUpdateStage(candidate.id, idx)}
                            className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-[10px] font-bold transition-all border ${
                              idx <= candidate.stageIndex 
                              ? 'bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-200' 
                              : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'
                            }`}
                          >
                            {idx <= candidate.stageIndex ? <CheckCircle2 className="w-3 h-3" /> : <Circle className="w-3 h-3" />}
                            <span>{stage}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailView;
