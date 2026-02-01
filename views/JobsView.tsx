
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, MapPin, DollarSign, Plus, ChevronRight, LayoutGrid, List } from 'lucide-react';
import { Job, Client, JobStatus } from '../types';

interface JobsViewProps {
  jobs: Job[];
  clients: Client[];
  onAdd: (job: Job) => void;
}

const JobsView: React.FC<JobsViewProps> = ({ jobs, clients }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const getClientName = (id: string) => clients.find(c => c.id === id)?.name || 'Unknown Client';

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Job Requirements</h2>
          <p className="text-slate-500">Track and manage open positions for your clients.</p>
        </div>
        <div className="flex space-x-3">
          <div className="flex bg-white border border-slate-200 rounded-lg p-1 mr-2">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-slate-100 text-slate-900' : 'text-slate-400'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-slate-100 text-slate-900' : 'text-slate-400'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 shadow-sm transition-all">
            <Plus className="w-4 h-4" />
            <span>Post New Job</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <Link 
            key={job.id} 
            to={`/jobs/${job.id}`}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:border-blue-300 hover:shadow-md transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 transform -translate-x-full group-hover:translate-x-0 transition-transform"></div>
            
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Briefcase className="w-5 h-5" />
              </div>
              <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                job.status === JobStatus.OPEN ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
              }`}>
                {job.status}
              </span>
            </div>

            <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{job.title}</h3>
            <p className="text-sm text-slate-600 font-medium mb-4">{getClientName(job.clientId)}</p>

            <div className="space-y-2 mb-6">
              <div className="flex items-center text-xs text-slate-500">
                <MapPin className="w-3.5 h-3.5 mr-2 text-slate-400" />
                {job.location}
              </div>
              <div className="flex items-center text-xs text-slate-500">
                <DollarSign className="w-3.5 h-3.5 mr-2 text-slate-400" />
                {job.salaryRange}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <span className="text-[11px] text-slate-400">Posted on {job.createdAt}</span>
              <div className="flex items-center text-blue-600 text-xs font-bold group-hover:translate-x-1 transition-transform">
                Manage Pipeline <ChevronRight className="w-3 h-3 ml-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default JobsView;
