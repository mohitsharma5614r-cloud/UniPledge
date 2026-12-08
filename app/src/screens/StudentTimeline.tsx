import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Lightbulb, ChevronRight, Check } from 'lucide-react';
import { timelineMilestones } from '@/data/channels';

export default function StudentTimeline() {
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>(null);
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className="up-shell up-interior">
      <div className="max-w-3xl mx-auto">
        {/* Profile Header */}
        <div className="up-page-intro-navy px-5 py-7 text-center sm:p-8">
          <img src="/images/mentor-avatar.jpg" alt="Mohit Sharma" className="w-20 h-20 rounded-full mx-auto border-[3px] object-cover" style={{ borderColor: 'rgba(255,255,255,0.3)' }} />
          <p className="mt-4 font-mono text-xs font-medium uppercase tracking-wide text-[#dce5fc]">Student timeline</p>
          <h1 className="up-display mt-2 !text-[clamp(38px,5vw,64px)]">Mohit Sharma</h1>
          <p className="text-sm text-white/70 mt-1">University of Padua &middot; Computer Science &middot; Italy</p>
          <div className="flex items-center justify-center gap-4 mt-3 text-xs text-white/60">
            <span>12 followers</span>
            <span>3.2K views</span>
          </div>
          <button onClick={() => setIsFollowing(!isFollowing)}
            className="mt-4 px-6 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition-all"
            style={{ backgroundColor: isFollowing ? 'rgba(255,255,255,0.2)' : 'var(--cta)', color: isFollowing ? 'white' : 'var(--text-primary)' }}>
            {isFollowing ? <><Check className="w-4 h-4" /> Following</> : 'Follow Journey'}
          </button>
        </div>

        {/* Timeline */}
        <div className="mt-10 relative">
          {/* Center line */}
          <div className="absolute left-[19px] md:left-1/2 md:-translate-x-[1px] top-0 bottom-0 w-0.5" style={{ backgroundColor: 'var(--surface-secondary)' }}>
            <motion.div className="w-full" style={{ backgroundColor: 'var(--primary-color)' }} initial={{ height: 0 }} whileInView={{ height: '70%' }} viewport={{ once: true }} transition={{ duration: 1.5, ease: 'easeInOut' }} />
          </div>

          <div className="space-y-8">
            {timelineMilestones.map((milestone, i) => {
              const isLeft = i % 2 === 0;
              const isCompleted = milestone.status === 'completed';
              const isCurrent = milestone.status === 'current';
              const isFuture = milestone.status === 'future';

              return (
                <motion.div key={milestone.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ delay: i * 0.1 }}
                  className={`flex gap-4 relative ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

                  {/* Node */}
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 ${isCurrent ? 'animate-pulse-ring' : ''}`}
                      style={{
                        backgroundColor: isCompleted ? 'var(--success)' : isCurrent ? 'var(--primary-color)' : 'var(--surface)',
                        borderColor: isFuture ? 'var(--surface-secondary)' : isCompleted ? 'var(--success)' : isCurrent ? 'var(--primary-color)' : 'var(--surface-secondary)',
                      }}>
                      {isCompleted && <Check className="w-4 h-4 text-white" />}
                      {isCurrent && <div className="w-3 h-3 rounded-full bg-white" />}
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block w-1/2" />

                  {/* Card */}
                  <div className="ml-14 min-w-0 flex-1 md:ml-0 md:w-1/2 md:flex-initial">
                    <div className="up-panel p-4 sm:p-5">
                      <p className="text-[11px] font-semibold tracking-wider" style={{ color: 'var(--primary-color)' }}>{milestone.date}</p>
                      <h3 className="font-display text-lg font-semibold mt-1" style={{ color: 'var(--text-primary)' }}>{milestone.title}</h3>
                      <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{milestone.description}</p>

                      {milestone.image && (
                        <img src={milestone.image} alt="" className="mt-3 rounded-lg w-full h-40 object-cover" />
                      )}

                      <div className="flex items-center gap-4 mt-3">
                        <button className="flex items-center gap-1 text-[11px]" style={{ color: 'var(--text-tertiary)' }}>
                          <Heart className="w-3.5 h-3.5" /> {milestone.reactions}
                        </button>
                        <button className="flex items-center gap-1 text-[11px]" style={{ color: 'var(--text-tertiary)' }}>
                          <MessageCircle className="w-3.5 h-3.5" /> {milestone.comments}
                        </button>
                        {milestone.tips && (
                          <button onClick={() => setExpandedMilestone(expandedMilestone === milestone.id ? null : milestone.id)}
                            className="flex items-center gap-1 text-[11px]" style={{ color: 'var(--primary-color)' }}>
                            <Lightbulb className="w-3.5 h-3.5" /> {milestone.tips.length} tips
                          </button>
                        )}
                      </div>

                      {expandedMilestone === milestone.id && milestone.tips && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="mt-3 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                          {milestone.tips.map((tip, j) => (
                            <div key={j} className="flex items-start gap-2 py-1">
                              <ChevronRight className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: 'var(--primary-color)' }} />
                              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{tip}</p>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
