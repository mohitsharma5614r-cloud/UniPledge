import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import PageIntro from '@/components/PageIntro';
import { Heart, MessageCircle, Lightbulb, ChevronRight, Check } from 'lucide-react';
import { timelineMilestones } from '@/data/channels';

export default function StudentTimeline() {
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const route = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: route, offset: ['start 65%', 'end 70%'] });
  const flown = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const planeTop = useTransform(flown, (value) => `${value * 100}%`);

  return (
    <div className="up-shell up-interior">
      <div className="max-w-3xl mx-auto">
        <PageIntro
          scene="mountain" pulse={isFollowing ? 1 : 0} tone="navy" label="Student timeline" title="Mohit Sharma"
          description={<>University of Padua &middot; Computer Science &middot; Italy<br />12 followers &middot; 3.2K views</>}
          media={<img src="/images/mentor-avatar.jpg" alt="Mohit Sharma" className="h-16 w-16 shrink-0 rounded-full border-[3px] border-white/40 object-cover sm:h-20 sm:w-20" />}
        >
          <button type="button" onClick={() => setIsFollowing(!isFollowing)} className={`up-button ${isFollowing ? 'up-button-dark' : 'up-light'}`}>
            {isFollowing ? <><Check className="w-4 h-4" /> Following</> : 'Follow journey'}
          </button>
        </PageIntro>

        {/* Timeline */}
        <div ref={route} className="mt-10 relative overflow-x-clip pb-6">
          {/* Route: drawn by scrolling, with the plane at its tip */}
          <div className="absolute left-[19px] md:left-1/2 md:-translate-x-[1px] top-0 bottom-0 w-0.5 bg-[var(--up-periwinkle)]" aria-hidden="true">
            <motion.div className="h-full w-full origin-top bg-[var(--up-orange)]" style={{ scaleY: flown }} />
            <motion.svg viewBox="0 0 40 40" className="absolute left-1/2 z-20 -ml-[19px] -mt-[22px] h-[38px] w-[38px] drop-shadow-md" style={{ top: planeTop }}>
              <path d="M20 38 L5 4 L20 12 Z" fill="#1550f0" /><path d="M20 38 L20 12 L35 4 Z" fill="#0b3cc4" />
            </motion.svg>
          </div>

          <div className="space-y-8">
            {timelineMilestones.map((milestone, i) => {
              const isLeft = i % 2 === 0;
              const isCompleted = milestone.status === 'completed';
              const isCurrent = milestone.status === 'current';
              const isFuture = milestone.status === 'future';

              return (
                <motion.div key={milestone.id} initial={{ opacity: 0, x: isLeft ? 60 : -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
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
                      <p className="text-sm font-semibold" style={{ color: 'var(--primary-color)' }}>{milestone.date}</p>
                      <h3 className="font-display text-lg font-semibold mt-1" style={{ color: 'var(--text-primary)' }}>{milestone.title}</h3>
                      <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{milestone.description}</p>

                      {milestone.image && (
                        <img src={milestone.image} alt="" className="mt-3 rounded-lg w-full h-40 object-cover" />
                      )}

                      <div className="flex items-center gap-4 mt-3">
                        <button className="flex min-h-[32px] items-center gap-1.5 text-sm font-medium" style={{ color: 'var(--text-tertiary)' }}>
                          <Heart className="w-4 h-4" /> {milestone.reactions}
                        </button>
                        <button className="flex min-h-[32px] items-center gap-1.5 text-sm font-medium" style={{ color: 'var(--text-tertiary)' }}>
                          <MessageCircle className="w-4 h-4" /> {milestone.comments}
                        </button>
                        {milestone.tips && (
                          <button onClick={() => setExpandedMilestone(expandedMilestone === milestone.id ? null : milestone.id)}
                            className="flex min-h-[32px] items-center gap-1.5 text-sm font-medium" style={{ color: 'var(--primary-color)' }}>
                            <Lightbulb className="w-4 h-4" /> {milestone.tips.length} tips
                          </button>
                        )}
                      </div>

                      {expandedMilestone === milestone.id && milestone.tips && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="mt-3 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                          {milestone.tips.map((tip, j) => (
                            <div key={j} className="flex items-start gap-2 py-1">
                              <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--primary-color)' }} />
                              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{tip}</p>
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
