import { useState } from 'react';
import { MapPin, Bookmark, Briefcase, Clock, FlaskConical, UserCheck, Check } from 'lucide-react';
import { jobs } from '@/data/jobs';
import PageIntro from '@/components/PageIntro';
import { morph, morphName } from '@/lib/morph';

const tabs = [
  { key: 'internship', label: 'Internships', icon: Briefcase },
  { key: 'part-time', label: 'Part-time', icon: Clock },
  { key: 'research', label: 'Research', icon: FlaskConical },
  { key: 'graduate', label: 'Graduate', icon: UserCheck },
];

function toggleId(previous: Set<string>, id: string) {
  const next = new Set(previous);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
}

export default function JobsInternships() {
  const [activeTab, setActiveTab] = useState('internship');
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [applied, setApplied] = useState<Set<string>>(new Set());
  const filtered = jobs.filter((job) => job.type === activeTab);

  return (
    <div className="up-shell up-interior">
      <PageIntro pulse={applied.size} scene="briefcase" label="Jobs and internships" title="Find your next opportunity." description="Browse internships, part-time jobs, research roles and graduate positions for international students." tone="navy" />

      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Opportunity type">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button type="button" key={key} aria-pressed={activeTab === key} onClick={() => morph(() => setActiveTab(key))} className="up-filter inline-flex items-center gap-2">
            <Icon size={15} aria-hidden="true" /> {label}
          </button>
        ))}
      </div>

      <p className="up-label mb-4 text-[var(--up-graphite)]" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'opportunity' : 'opportunities'}
      </p>

      {filtered.length === 0 && (
        <div className="up-panel p-8 text-center"><h2 className="up-section-title">No opportunities in this category</h2><p className="mt-2 text-sm text-[var(--up-graphite)]">Choose another filter to keep exploring.</p></div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((job, i) => (
          <article key={job.id} style={morphName(job.id, i)} className="up-panel up-lift flex min-w-0 flex-col gap-4 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="up-icon-tile font-mono text-xs font-medium" aria-hidden="true">{job.logo}</span>
              <div className="min-w-0 flex-1">
                <h2 className="up-title up-title-lg">{job.title}</h2>
                <p className="mt-1 text-sm text-[var(--up-graphite)]">{job.company}</p>
              </div>
              <button type="button" className="up-circle text-[var(--up-blue)] hover:bg-[var(--up-blue-soft)]" aria-pressed={saved.has(job.id)} aria-label={`Save ${job.title}`} onClick={() => setSaved((previous) => toggleId(previous, job.id))}>
                <Bookmark size={18} fill={saved.has(job.id) ? 'currentColor' : 'none'} aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[var(--up-graphite)]">
              <span className="inline-flex items-center gap-1"><MapPin size={14} className="text-[var(--up-blue)]" aria-hidden="true" /> {job.location}</span>
              {[job.field, job.pay, ...(job.isRemote ? ['Remote'] : [])].map((detail) => (
                <span key={detail} className="rounded-full bg-[var(--surface-secondary)] px-2.5 py-1">{detail}</span>
              ))}
            </div>
            <p className="text-sm leading-relaxed text-[var(--up-graphite)]">{job.description}</p>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[var(--up-rule)] pt-3">
              <span className="text-xs text-[var(--up-graphite)]">{job.postedAt}</span>
              <button type="button" aria-pressed={applied.has(job.id)}
                className={`up-button ${applied.has(job.id) ? 'up-button-outline' : 'up-button-blue'}`}
                onClick={() => setApplied((previous) => toggleId(previous, job.id))}>
                {applied.has(job.id) ? <><Check size={16} aria-hidden="true" /> Marked as applied</> : 'Mark as applied'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
