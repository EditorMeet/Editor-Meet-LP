import React from 'react';
import { Applicant } from '../types';
import Button from './Button';
import { ArrowLeft, User, FileText, Clock, DollarSign, Link as LinkIcon } from 'lucide-react';

interface AdminDashboardProps {
  applicants: Applicant[];
  onBack: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ applicants, onBack }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 pt-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
          </div>
          <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
            <span className="text-slate-400 text-sm">Total Entries:</span>
            <span className="ml-2 text-xl font-bold text-amber-400">{applicants.length}</span>
          </div>
        </div>

        {applicants.length === 0 ? (
          <div className="bg-slate-900 rounded-xl p-12 text-center border border-slate-800 border-dashed">
            <p className="text-slate-500 text-lg">No entries yet.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {applicants.map((app) => (
              <div key={app.id} className="bg-slate-900 rounded-xl p-6 border border-slate-800 hover:border-slate-700 transition-all">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 pb-4 border-b border-slate-800 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-900/30 flex items-center justify-center text-blue-400">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{app.name}</h3>
                      <p className="text-sm text-slate-400">{app.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1 bg-amber-500/10 text-amber-400 rounded-full text-xs font-bold border border-amber-500/20">
                      {app.workStyle}
                    </span>
                    <p className="text-xs text-slate-500 mt-1">{app.submittedAt}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-slate-500 uppercase tracking-wider font-bold">Expertise</label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {app.expertise.map((exp, i) => (
                          <span key={i} className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded text-xs border border-slate-700">
                            {exp}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {app.software && app.software.length > 0 && (
                      <div>
                        <label className="text-xs text-slate-500 uppercase tracking-wider font-bold">Software</label>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {app.software.map((soft, i) => (
                            <span key={i} className="px-2 py-0.5 bg-blue-900/30 text-blue-200 rounded text-xs border border-blue-800/50">
                              {soft}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1 block">Links</label>
                      <div className="flex flex-col gap-2">
                        <a href={app.portfolio} target="_blank" rel="noopener noreferrer" className="flex items-center text-blue-400 hover:underline text-sm truncate">
                          <LinkIcon className="w-3 h-3 mr-1.5" /> Portfolio: {app.portfolio}
                        </a>
                        {app.resume && (
                          <a href={app.resume} target="_blank" rel="noopener noreferrer" className="flex items-center text-slate-400 hover:text-white hover:underline text-sm truncate">
                            <FileText className="w-3 h-3 mr-1.5" /> Resume: {app.resume}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs text-slate-500 uppercase tracking-wider font-bold flex items-center gap-1">
                                <Clock className="w-3 h-3" /> Availability
                            </label>
                            <div className="mt-1 text-sm text-slate-300">
                                {app.hours.join(", ")}
                            </div>
                        </div>
                        <div>
                            <label className="text-xs text-slate-500 uppercase tracking-wider font-bold flex items-center gap-1">
                                <DollarSign className="w-3 h-3" /> Rate
                            </label>
                            <div className="mt-1 text-sm text-slate-300">
                                {app.hourlyRate || "-"}
                            </div>
                        </div>
                    </div>

                    <div>
                      <label className="text-xs text-slate-500 uppercase tracking-wider font-bold">Source</label>
                      <p className="text-sm text-slate-300 mt-1">{app.source}</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1 block">Experience</label>
                        <p className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed bg-slate-950/50 p-3 rounded-lg border border-slate-800">{app.experience}</p>
                     </div>
                     <div>
                        <label className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1 block">Interest</label>
                        <p className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed bg-slate-950/50 p-3 rounded-lg border border-slate-800">{app.interest || "Not specified"}</p>
                     </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;