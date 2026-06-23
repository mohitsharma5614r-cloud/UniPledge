import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Bookmark, Briefcase, Clock, GraduationCap, FlaskConical, UserCheck } from 'lucide-react';
import { jobs } from '@/data/jobs';

const tabs = [
  { key: 'internship', label: 'Internships', icon: Briefcase },
  { key: 'part-time', label: 'Part-time', icon: Clock },
  { key: 'research', label: 'Research', icon: FlaskConical },
  { key: 'graduate', label: 'Graduate', icon: UserCheck },
];

const filterPills = ['Remote', 'On-site', 'With Visa Sponsorship', 'Paid Only', 'This Week'];

export default function JobsInternships() {
  const [activeTab, setActiveTab] = useState('internship');
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [applied, setApplied] = useState<Set<string>>(new Set());

  const filtered = jobs.filter((j) => j.type === activeTab);

  const toggleSave = (id: string) => {
    setSaved((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  };

  return (
    <div className="pt-20 px-4 pb-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-2xl md:text-3xl font-semibold" style={{ color: 'var(--text-primary)' }}>Jobs & Internships</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Opportunities for international students</p>

        {/* Tabs */}
        <div className="flex p-1 rounded-lg mt-6 gap-1 overflow-x-auto" style={{ backgroundColor: 'var(--surface-secondary)' }}>
          {tabs.map((tab) => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md text-xs font-medium whitespace-nowrap transition-all flex-shrink-0 ${activeTab === tab.key ? 'shadow-sm' : ''}`}
              style={activeTab === tab.key ? { backgroundColor: 'var(--surface)', color: 'var(--text-primary)' } : { color: 'var(--text-tertiary)' }}>
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-2 mt-3 overflow-x-auto scrollbar-hide pb-1">
          {filterPills.map((f) => (
            <button key={f} className="px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap flex-shrink-0 border"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>{f}</button>
          ))}
        </div>

        {/* Job Cards */}
        <div className="mt-4 space-y-3">
          {filtered.map((job, i) => (
            <motion.div key={job.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="rounded-xl p-5" style={{ backgroundColor: 'var(--surface)', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ backgroundColor: 'var(--primary-color)' }}>
                    {job.logo}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{job.title}</h3>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{job.company}</p>
                  </div>
                </div>
                <button onClick={() => toggleSave(job.id)}>
                  <Bookmark className={`w-4 h-4 ${saved.has(job.id) ? 'fill-[var(--primary-color)] text-[var(--primary-color)]' : ''}`} style={{ color: saved.has(job.id) ? 'var(--primary-color)' : 'var(--text-tertiary)' }} />
                </button>
              </div>

              <div className="flex items-center gap-3 mt-2 flex-wrap">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" style={{ color: 'var(--text-tertiary)' }} />
                  <span className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>{job.location}</span>
                </div>
                {job.isRemote && <span className="px-2 py-0.5 rounded-full text-[9px] font-medium" style={{ backgroundColor: 'rgba(107,70,193,0.1)', color: 'var(--primary-color)' }}>Remote</span>}
              </div>

              <div className="flex gap-2 mt-3">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium capitalize" style={{ backgroundColor: 'var(--surface-secondary)', color: 'var(--text-secondary)' }}>{job.type}</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium" style={{ backgroundColor: 'var(--surface-secondary)', color: 'var(--text-secondary)' }}>{job.field}</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold" style={{ backgroundColor: 'rgba(212,255,0,0.2)', color: 'var(--text-primary)' }}>{job.pay}</span>
              </div>

              <p className="text-xs mt-3 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>{job.description}</p>

              <div className="flex items-center justify-between mt-4 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                <span className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>{job.postedAt}</span>
                <button onClick={() => setApplied((p) => { const n = new Set(p); n.has(job.id) ? n.delete(job.id) : n.add(job.id); return n; })}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${applied.has(job.id) ? '' : ''}`}
                  style={applied.has(job.id) ? { backgroundColor: 'rgba(16,185,129,0.1)', color: 'var(--success)' } : { backgroundColor: 'var(--primary-color)', color: 'white' }}>
                  {applied.has(job.id) ? 'Applied ✓' : 'Apply Now'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
