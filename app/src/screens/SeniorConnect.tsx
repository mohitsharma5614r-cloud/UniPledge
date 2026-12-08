import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Star, Check } from 'lucide-react';
import { mentors } from '@/data/mentors';
import PageIntro from '@/components/PageIntro';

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
        <button type="button" className="up-button bg-[#fffaf3] text-[#14213e] hover:bg-[#dce5fc]" onClick={() => setShowMentorModal(true)}>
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
              className="up-panel overflow-hidden">
              {/* Cover */}
              <div className="h-24 bg-gradient-to-br from-[var(--up-blue-soft)] to-[var(--up-periwinkle)]" />
              {/* Avatar */}
              <div className="relative px-5">
                <img src={m.avatar} alt={m.name} className="absolute -top-9 left-1/2 h-[72px] w-[72px] -translate-x-1/2 rounded-full border-[3px] bg-[var(--up-periwinkle)] object-cover" style={{ borderColor: 'var(--surface)' }} />
              </div>

              <div className="pt-10 pb-5 px-5 text-center">
                <h2 className="up-section-title">{m.name}</h2>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{m.university}</p>
                <p className="text-[11px]" style={{ color: 'var(--text-tertiary)' }}>{m.course}</p>
                <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-medium" style={{ backgroundColor: 'rgba(107,70,193,0.1)', color: 'var(--primary-color)' }}>{m.country}</span>
                <p className="text-[10px] mt-1" style={{ color: 'var(--text-tertiary)' }}>Class of {m.graduationYear}</p>

                <div className="flex items-center justify-center gap-4 mt-3 text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                  <span>{m.sessions} sessions</span>
                  <span className="flex items-center gap-0.5"><Star className="w-3 h-3 fill-amber-400 text-amber-400" />{m.rating}</span>
                  <span style={{ color: 'var(--success)' }}>{m.helpfulPercent}% helpful</span>
                </div>

                {/* Pricing Tiers */}
                <div className="grid grid-cols-3 gap-2 mt-4">
                  {([
                    { key: 'quick' as const, label: 'Quick Chat', price: m.tiers.quick.price, duration: m.tiers.quick.duration },
                    { key: 'deep' as const, label: 'Deep Dive', price: m.tiers.deep.price, duration: m.tiers.deep.duration },
                    { key: 'full' as const, label: 'Full Guidance', price: m.tiers.full.price, duration: m.tiers.full.duration },
                  ]).map((tier) => (
                    <button key={tier.key} onClick={() => handleOpenModal(m.id, tier.key)}
                      className="rounded-xl border bg-[var(--up-paper)] p-2 text-center transition-colors hover:border-[var(--up-blue)] hover:bg-[var(--up-blue-soft)]"
                      style={{ borderColor: 'var(--border)' }}>
                      <p className="text-[9px]" style={{ color: 'var(--text-tertiary)' }}>{tier.label}</p>
                      <p className="font-display text-sm font-bold" style={{ color: 'var(--text-primary)' }}>&#x20B9;{tier.price}</p>
                      <p className="text-[8px]" style={{ color: 'var(--text-tertiary)' }}>{tier.duration}</p>
                    </button>
                  ))}
                </div>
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
                    <h3 className="font-display text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Booking Confirmed!</h3>
                    <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>You're all set to meet with {mentor.name}. We've sent a calendar invite and Google Meet link to your email.</p>
                    <button onClick={() => setBookingMentor(null)} className="px-6 py-2.5 rounded-lg text-sm font-semibold border transition-colors" style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}>
                      Done
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>Book Session with {mentor.name}</h3>
                    <div className="mt-4 p-3 rounded-lg flex items-center justify-between" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                      <div>
                        <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Selected Tier</p>
                        <p className="text-sm font-medium capitalize" style={{ color: 'var(--text-primary)' }}>{selectedTier}</p>
                      </div>
                      <p className="font-display text-xl font-bold" style={{ color: 'var(--primary-color)' }}>&#x20B9;{mentor.tiers[selectedTier].price}</p>
                    </div>
                    <div className="mt-4">
                      <p className="text-xs font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Available Dates</p>
                      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        {Array.from({ length: 14 }, (_, i) => {
                          const date = new Date();
                          date.setDate(date.getDate() + i + 1);
                          const isSelected = selectedDate === i;
                          return (
                            <button key={i} onClick={() => setSelectedDate(i)} className="p-2 rounded-lg text-center text-[10px] border transition-colors flex-shrink-0 w-12"
                              style={{ 
                                borderColor: isSelected ? 'var(--primary-color)' : 'var(--border)',
                                backgroundColor: isSelected ? 'rgba(107,70,193,0.1)' : 'transparent'
                              }}>
                              <p style={{ color: isSelected ? 'var(--primary-color)' : 'var(--text-tertiary)' }}>{date.toLocaleDateString('en', { weekday: 'short' })}</p>
                              <p className="font-medium" style={{ color: isSelected ? 'var(--primary-color)' : 'var(--text-primary)' }}>{date.getDate()}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="mt-4">
                      <p className="text-xs font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Time Slots</p>
                      <div className="flex gap-2 flex-wrap">
                        {['10:00 AM', '11:30 AM', '2:00 PM', '4:30 PM', '6:00 PM'].map((t) => {
                          const isSelected = selectedTime === t;
                          return (
                            <button key={t} onClick={() => setSelectedTime(t)} className="px-3 py-1.5 rounded-lg text-xs border transition-colors" 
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
                        <span className="w-5 h-5 border-2 border-zinc-900 dark:border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        `Book Session \u00B7 \u20B9${mentor.tiers[selectedTier].price}`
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
                
                <h3 className="font-display text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Become a Mentor</h3>
                <p className="text-sm mb-6 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  We are currently onboarding top-tier alumni manually. If you want to earn money guiding the next generation, please send your LinkedIn profile to:
                </p>
                
                <div className="p-3 rounded-lg mb-6 flex items-center justify-center gap-2 select-all" style={{ backgroundColor: 'var(--surface-secondary)', border: '1px solid var(--border)' }}>
                  <p className="font-mono text-sm font-bold" style={{ color: 'var(--success)' }}>mentors@unipledge.com</p>
                </div>
                
                <button onClick={() => setShowMentorModal(false)} className="up-button up-button-blue w-full">
                  Got it!
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
