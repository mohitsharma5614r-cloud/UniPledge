import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, GripVertical, ClipboardList, ArrowUpRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { Link } from 'react-router-dom';
import PageIntro from '@/components/PageIntro';

const columns = [
  { key: 'research', label: 'Research', color: '#7f8db8' },
  { key: 'applied', label: 'Applied', color: '#1550f0' },
  { key: 'under-review', label: 'Under review', color: '#ff8a1f' },
  { key: 'accepted', label: 'Accepted', color: '#1c9a68' },
  { key: 'rejected', label: 'Rejected', color: '#c62a3b' },
  { key: 'enrolled', label: 'Enrolled', color: '#0a1640' },
];

export default function ApplicationTracker() {
  const { applications, moveApplication } = useAppStore();
  const [dragging, setDragging] = useState<string | null>(null);
  const [dragOverCol, setDragOverCol] = useState<string | null>(null);

  const handleDragStart = (id: string) => { setDragging(id); };
  const handleDragEnd = () => { setDragging(null); setDragOverCol(null); };
  const handleDrop = (colKey: string) => {
    if (dragging) { moveApplication(dragging, colKey); setDragging(null); setDragOverCol(null); }
  };

  return (
    <div className="up-shell up-interior">
      <PageIntro scene="clipboard" label="Application tracker" title="My applications" description="Keep an eye on deadlines and move applications through each stage." />

      {applications.length === 0 && (
        <section className="up-panel mb-5 p-6 sm:p-8">
          <span className="up-icon-tile mb-3"><ClipboardList size={22} aria-hidden="true" /></span>
          <h2 className="up-section-title">Your application board is empty</h2>
          <p className="mb-4 mt-2 text-sm text-[var(--up-graphite)]">Start by exploring universities and deciding where you want to apply.</p>
          <Link to="/explore" className="up-button up-button-blue">Explore universities <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </section>
      )}

      <div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
          {columns.map((col) => {
            const colApps = applications.filter((a) => a.stage === col.key);
            const isDropTarget = dragOverCol === col.key;
            return (
              <motion.div key={col.key} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                className={`up-panel w-[min(250px,78vw)] shrink-0 snap-start p-4 transition-colors ${isDropTarget ? 'ring-2 ring-dashed' : ''}`}
                style={{ backgroundColor: 'var(--surface-secondary)', outline: isDropTarget ? `2px dashed ${col.color}` : undefined }}
                onDragOver={(e) => { e.preventDefault(); setDragOverCol(col.key); }}
                onDragLeave={() => setDragOverCol(null)}
                onDrop={(e) => { e.preventDefault(); handleDrop(col.key); }}>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col.color }} />
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{col.label}</h3>
                  <span className="ml-auto text-sm font-semibold px-2.5 py-0.5 rounded-full" style={{ backgroundColor: 'var(--surface)', color: 'var(--text-secondary)' }}>
                    {colApps.length}
                  </span>
                </div>

                <div className="space-y-3 min-h-[100px]">
                  {colApps.map((app) => (
                    <div key={app.id} draggable onDragStart={() => handleDragStart(app.id)} onDragEnd={handleDragEnd}
                      className={`p-4 rounded-lg cursor-grab active:cursor-grabbing transition-all ${dragging === app.id ? 'opacity-50 rotate-2 scale-105 shadow-xl' : ''}`}
                      style={{ backgroundColor: 'var(--surface)', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                      <div className="flex items-start gap-2">
                        <GripVertical className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--text-tertiary)' }} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{app.universityName}</p>
                          <p className="text-xs truncate" style={{ color: 'var(--text-secondary)' }}>{app.course}</p>
                          <div className="flex items-center gap-1 mt-2">
                            <Calendar className="w-3 h-3" style={{ color: 'var(--text-tertiary)' }} />
                            <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Due: {app.deadline}</span>
                          </div>
                          <div className="mt-2">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{app.progress}% complete</span>
                            </div>
                            <div className="h-1 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                              <div className="h-full rounded-full transition-all" style={{ width: `${app.progress}%`, backgroundColor: col.color }} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
