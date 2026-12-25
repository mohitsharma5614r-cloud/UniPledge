import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Star, Check, GraduationCap, MapPin, ThumbsUp } from 'lucide-react';
import { mentors } from '@/data/mentors';
import PageIntro from '@/components/PageIntro';

const tierLabels = { quick: 'Quick chat', deep: 'Deep dive', full: 'Full guidance' };

export default function SeniorConnect() {
  const [search, setSearch] = useState('');
  const [bookingMentor, setBookingMentor] = useState<string | null>(null);
  const [selectedTier, setSelectedTier] = useState<'quick' | 'deep' | 'full'>('quick');
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'processing' | 'success'>('idle');
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showMentorModal, setShowMentorModal] = useState(false);

  const filtered = mentors.filter((m) =>
    !search || m.name.toLowerCase().includes(search.toLowerCase()) || m.university.toLowerCase().includes(search.toLowerCase()) || m.course.toLowerCase().includes(search.toLowerCase())
  );

  const mentor = mentors.find((m) => m.id === bookingMentor);

  const handleOpenModal = (mentorId: string, tier: 'quick' | 'deep' | 'full') => {
    setBookingMentor(mentorId);
    setSelectedTier(tier);
    setBookingStatus('idle');
    setSelectedDate(null);
    setSelectedTime(null);
  };

  return (
    <div className="up-shell up-interior">
      <PageIntro label="Student mentors" title="Talk to someone who’s been there." description="Find a mentor by university, course or name. Compare session options before choosing a time." tone="navy">
        <button type="button" className="up-button up-light" onClick={() => setShowMentorModal(true)}>
          Apply as a mentor
        </button>
      </PageIntro>

      <div>
        <div className="up-panel flex flex-wrap items-end gap-4 p-4 sm:p-5">
          <div className="w-full max-w-xl">
            <label htmlFor="mentor-search" className="up-form-label">Find a mentor</label>
            <div className="relative">
              <Search size={19} className="pointer-events-none absolute left-4 top-[15px] text-[var(--up-blue)]" aria-hidden="true" />
              <input id="mentor-search" type="search" className="up-input pl-12" placeholder="Name, university or course" value={search} onChange={(event) => setSearch(event.target.value)} />
            </div>
          </div>
          <p aria-live="polite" className="text-sm text-[var(--up-graphite)]">
            {filtered.length} {filtered.length === 1 ? 'mentor' : 'mentors'}
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
          {filtered.map((m, i) => (
            <motion.div key={m.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}
              className="up-panel up-lift p-5 sm:p-6">
              <div className="flex items-center gap-4">
                <img src={m.avatar} alt="" className="h-16 w-16 shrink-0 rounded-full bg-[var(--up-periwinkle)] object-cover" />
                <div className="min-w-0">
                  <h2 className="up-title up-title-lg">{m.name}</h2>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-[var(--up-ink)]">
                    <Star size={15} className="fill-amber-400 text-amber-400" aria-hidden="true" /> {m.rating}
                    <span className="font-medium text-[var(--up-graphite)]">from {m.sessions} sessions</span>
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <p className="up-meta"><GraduationCap size={17} aria-hidden="true" /> {m.course}, class of {m.graduationYear}</p>
                <p className="up-meta"><MapPin size={17} aria-hidden="true" /> {m.university}, {m.country}</p>
                <p className="up-meta"><ThumbsUp size={17} aria-hidden="true" /> {m.helpfulPercent}% found this mentor helpful</p>
              </div>

              <div className="mt-5 space-y-2 border-t border-[var(--up-rule)] pt-4">
                {(['quick', 'deep', 'full'] as const).map((key) => (
                  <button type="button" key={key} onClick={() => handleOpenModal(m.id, key)}
                    className="group flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl bg-[#f1f6ff] px-4 text-left text-sm transition-colors hover:bg-[var(--up-blue)] hover:text-white">
                    <span className="font-semibold">{tierLabels[key]} <span className="font-medium text-[var(--up-graphite)] group-hover:text-white">· {m.tiers[key].duration}</span></span>
                    <span className="text-base font-bold">₹{m.tiers[key].price}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="up-panel p-8 text-center">
            <h2 className="up-section-title">No matching mentors</h2>
            <p className="mb-4 mt-2 text-sm text-[var(--up-graphite)]">Try a different name, university or course.</p>
            <button type="button" className="up-button up-button-outline" onClick={() => setSearch('')}>Clear search</button>
          </div>
        )}

        {/* Booking Modal */}
        <AnimatePresence>
          {mentor && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-end justify-center" onClick={() => setBookingMentor(null)}>
              <div className="absolute inset-0 bg-black/40" />
              <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25 }}
                className="up-panel relative max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-b-none p-6" style={{ backgroundColor: 'var(--surface)' }} onClick={(e) => e.stopPropagation()}>
                {bookingStatus === 'success' ? (
                  <div className="py-8 text-center">
                    <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
                      <Check className="w-8 h-8" />
                    </div>
                    <h3 className="font-display text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Booking confirmed</h3>
                    <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>You're all set to meet with {mentor.name}. We've sent a calendar invite and Google Meet link to your email.</p>
                    <button onClick={() => setBookingMentor(null)} className="px-6 py-2.5 rounded-lg text-sm font-semibold border transition-colors" style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}>
                      Done
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>Book a session with {mentor.name}</h3>
                    <div className="mt-4 p-3 rounded-lg flex items-center justify-between" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                      <div>
                        <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Session</p>
                        <p className="text-base font-semibold text-[var(--up-ink)]">{tierLabels[selectedTier]}</p>
                      </div>
                      <p className="font-display text-xl font-bold" style={{ color: 'var(--primary-color)' }}>&#x20B9;{mentor.tiers[selectedTier].price}</p>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Choose a date</p>
                      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        {Array.from({ length: 14 }, (_, i) => {
                          const date = new Date();
                          date.setDate(date.getDate() + i + 1);
                          const isSelected = selectedDate === i;
                          return (
                            <button key={i} onClick={() => setSelectedDate(i)} className="w-14 flex-shrink-0 rounded-xl border px-1 py-2 text-center text-sm transition-colors"
                              style={{ 
                                borderColor: isSelected ? 'var(--primary-color)' : 'var(--border)',
                                backgroundColor: isSelected ? 'var(--up-blue-soft)' : 'transparent'
                              }}>
                              <p style={{ color: isSelected ? 'var(--primary-color)' : 'var(--text-tertiary)' }}>{date.toLocaleDateString('en', { weekday: 'short' })}</p>
                              <p className="font-medium" style={{ color: isSelected ? 'var(--primary-color)' : 'var(--text-primary)' }}>{date.getDate()}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Choose a time</p>
                      <div className="flex gap-2 flex-wrap">
                        {['10:00 AM', '11:30 AM', '2:00 PM', '4:30 PM', '6:00 PM'].map((t) => {
                          const isSelected = selectedTime === t;
                          return (
                            <button key={t} onClick={() => setSelectedTime(t)} className="min-h-[42px] rounded-xl border px-4 text-sm font-medium transition-colors" 
                              style={{ 
                                borderColor: isSelected ? 'var(--primary-color)' : 'var(--border)', 
                                backgroundColor: isSelected ? 'var(--primary-color)' : 'transparent',
                                color: isSelected ? 'white' : 'var(--text-secondary)' 
                              }}>
                              {t}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        setBookingStatus('processing');
                        setTimeout(() => setBookingStatus('success'), 1500);
                      }}
                      disabled={selectedDate === null || !selectedTime || bookingStatus === 'processing'}
                      className="up-button up-button-blue mt-6 w-full">
                      {bookingStatus === 'processing' ? (
                        <span className="w-5 h-5 border-2 border-[var(--up-graphite)] border-t-transparent rounded-full animate-spin" />
                      ) : (
                        `Book session \u00B7 \u20B9${mentor.tiers[selectedTier].price}`
                      )}
                    </button>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mentor Application Modal */}
        <AnimatePresence>
          {showMentorModal && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={() => setShowMentorModal(false)}>
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
              <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} transition={{ type: 'spring', damping: 25 }}
                className="up-panel relative w-full max-w-sm p-6 text-center" onClick={(e) => e.stopPropagation()}>
                
                <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
                  <Star className="w-8 h-8" />
                </div>
                
                <h3 className="font-display text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Become a mentor</h3>
                <p className="text-sm mb-6 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  We review mentor applications by hand. To guide students and get paid for it, send your LinkedIn profile to:
                </p>
                
                <div className="p-3 rounded-lg mb-6 flex items-center justify-center gap-2 select-all" style={{ backgroundColor: 'var(--surface-secondary)', border: '1px solid var(--border)' }}>
                  <p className="font-mono text-sm font-bold" style={{ color: 'var(--success)' }}>mentors@unipledge.com</p>
                </div>
                
                <button onClick={() => setShowMentorModal(false)} className="up-button up-button-blue w-full">
                  Done
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
