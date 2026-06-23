import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Calendar, GripVertical } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const columns = [
  { key: 'research', label: 'Research', color: '#9CA3AF' },
  { key: 'applied', label: 'Applied', color: '#6B46C1' },
  { key: 'under-review', label: 'Under Review', color: '#F59E0B' },
  { key: 'accepted', label: 'Accepted', color: '#10B981' },
  { key: 'rejected', label: 'Rejected', color: '#EF4444' },
  { key: 'enrolled', label: 'Enrolled', color: '#D4FF00' },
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
    <div className="pt-20 px-4 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-semibold" style={{ color: 'var(--text-primary)' }}>My Applications</h1>
            <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>Drag cards to update status</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
          {columns.map((col) => {
            const colApps = applications.filter((a) => a.stage === col.key);
            const isDropTarget = dragOverCol === col.key;
            return (
              <motion.div key={col.key} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                className={`flex-shrink-0 w-72 snap-start rounded-xl p-4 transition-colors ${isDropTarget ? 'ring-2 ring-dashed' : ''}`}
                style={{ backgroundColor: 'var(--surface-secondary)', ...{ ...(isDropTarget ? { outline: `2px dashed ${col.color}` } : {}) } }}
                onDragOver={(e) => { e.preventDefault(); setDragOverCol(col.key); }}
                onDragLeave={() => setDragOverCol(null)}
                onDrop={(e) => { e.preventDefault(); handleDrop(col.key); }}>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: col.color }} />
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{col.label}</h3>
                  <span className="ml-auto text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--surface)', color: 'var(--text-secondary)' }}>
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
                          <p className="text-[11px] truncate" style={{ color: 'var(--text-secondary)' }}>{app.course}</p>
                          <div className="flex items-center gap-1 mt-2">
                            <Calendar className="w-3 h-3" style={{ color: 'var(--text-tertiary)' }} />
                            <span className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>Due: {app.deadline}</span>
                          </div>
                          <div className="mt-2">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[9px]" style={{ color: 'var(--text-tertiary)' }}>{app.progress}% complete</span>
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
