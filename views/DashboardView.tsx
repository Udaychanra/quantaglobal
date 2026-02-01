
import React from 'react';
import { 
  Users, 
  Briefcase, 
  UserCheck, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { Client, Job, Candidate, ClientStatus, JobStatus } from '../types';
import { RECRUITMENT_STAGES, STAGE_COLORS } from '../constants';

interface DashboardProps {
  clients: Client[];
  jobs: Job[];
  candidates: Candidate[];
}

const DashboardView: React.FC<DashboardProps> = ({ clients, jobs, candidates }) => {
  const activeClients = clients.filter(c => c.status === ClientStatus.ACTIVE).length;
  const openJobs = jobs.filter(j => j.status === JobStatus.OPEN).length;
  const inPipeline = candidates.filter(c => c.stageIndex > 0 && c.stageIndex < 8).length;
  const successfulHires = candidates.filter(c => c.stageIndex === 8).length;

  // Pipeline Data for Chart
  const pipelineData = RECRUITMENT_STAGES.map((stage, index) => ({
    name: stage,
    count: candidates.filter(c => c.stageIndex === index).length,
  }));

  const COLORS = ['#3b82f6', '#6366f1', '#8b5cf6', '#d946ef', '#ec4899', '#f43f5e', '#f97316', '#14b8a6', '#22c55e'];

  const stats = [
    { label: 'Active Clients', value: activeClients, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', change: '+12%', positive: true },
    { label: 'Open Requirements', value: openJobs, icon: Briefcase, color: 'text-indigo-600', bg: 'bg-indigo-50', change: '+5%', positive: true },
    { label: 'Candidates in Pipeline', value: inPipeline, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50', change: '-2%', positive: false },
    { label: 'Successful Hires', value: successfulHires, icon: UserCheck, color: 'text-green-600', bg: 'bg-green-50', change: '+18%', positive: true },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Workspace Dashboard</h2>
          <p className="text-slate-500">Good morning, Alex. Here's what's happening at Quanta Global.</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
            Export Report
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm transition-colors">
            New Requirement
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center space-x-1 text-xs font-bold ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                <span>{stat.change}</span>
                {stat.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              </div>
            </div>
            <p className="text-slate-500 text-sm font-medium mb-1">{stat.label}</p>
            <h3 className="text-3xl font-bold text-slate-900">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900">Recruitment Pipeline Overview</h3>
            <select className="text-sm border-none bg-slate-100 rounded-lg px-3 py-1 focus:ring-0 cursor-pointer">
              <option>All Jobs</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pipelineData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 11 }}
                  interval={0}
                  angle={-15}
                  textAnchor="end"
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {pipelineData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Recent Activities</h3>
          <div className="space-y-6">
            {candidates.slice(0, 4).map((can, i) => (
              <div key={i} className="flex items-start space-x-4">
                <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${STAGE_COLORS[can.stageIndex].split(' ')[0]}`}></div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {can.name} <span className="font-normal text-slate-500">moved to</span> {RECRUITMENT_STAGES[can.stageIndex]}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{can.updatedAt}</p>
                </div>
              </div>
            ))}
            <button className="w-full py-2 text-sm text-blue-600 font-semibold hover:bg-blue-50 rounded-lg transition-colors">
              View All Activities
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
