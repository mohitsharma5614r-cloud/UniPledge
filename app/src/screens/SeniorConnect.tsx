import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Star, Check } from 'lucide-react';
import { mentors } from '@/data/mentors';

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
    <div className="pt-20 px-4 pb-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-semibold" style={{ color: 'var(--text-primary)' }}>Senior Connect</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Learn from students who've been through the same journey</p>
          </div>
          
          <div className="p-4 rounded-xl border flex flex-col sm:flex-row items-center gap-4" style={{ backgroundColor: 'rgba(16, 185, 129, 0.05)', borderColor: 'rgba(16, 185, 129, 0.2)' }}>
            <div>
              <p className="text-sm font-bold" style={{ color: 'var(--success)' }}>Want to become an Alumni Mentor?</p>
              <p className="text-xs mt-0.5 max-w-[250px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>Earn money by guiding incoming students through the visa and university process.</p>
            </div>
            <button 
              onClick={() => setShowMentorModal(true)}
              className="px-4 py-2 rounded-lg text-xs font-bold text-white shadow-sm transition-transform hover:scale-105 whitespace-nowrap" 
              style={{ backgroundColor: 'var(--success)' }}
            >
              Apply as Mentor
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="mt-6 flex items-center rounded-xl px-4 h-12" style={{ backgroundColor: 'var(--surface)', border: '1.5px solid var(--border)' }}>
          <Search className="w-5 h-5 mr-3 flex-shrink-0" style={{ color: 'var(--text-tertiary)' }} />
          <input type="text" placeholder="Search by name, university, or course..." className="flex-1 bg-transparent text-sm outline-none" style={{ color: 'var(--text-primary)' }} value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
          {filtered.map((m, i) => (
            <motion.div key={m.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}
              className="rounded-xl overflow-hidden card-hover" style={{ backgroundColor: 'var(--surface)', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
              {/* Cover */}
              <div className="h-20 relative" style={{ background: `linear-gradient(135deg, ${m.id === '1' ? '#6B46C120' : m.id === '2' ? '#10B98120' : m.id === '3' ? '#F59E0B20' : '#3B82F620'}, ${m.id === '1' ? '#4C1D9515' : m.id === '2' ? '#05966915' : m.id === '3' ? '#D9770615' : '#2563EB15'})` }} />
              {/* Avatar */}
              <div className="relative px-5">
                <img src={m.avatar} alt={m.name} className="w-[72px] h-[72px] rounded-full border-[3px] object-cover absolute -top-9" style={{ borderColor: 'var(--surface)' }} />
              </div>

              <div className="pt-10 pb-5 px-5 text-center">
                <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>{m.name}</h3>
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
                      className="p-2 rounded-lg border text-center transition-all hover:border-[var(--primary-color)]"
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

        {/* Booking Modal */}
        <AnimatePresence>
          {mentor && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-end justify-center" onClick={() => setBookingMentor(null)}>
              <div className="absolute inset-0 bg-black/40" />
              <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25 }}
                className="relative w-full max-w-lg rounded-t-2xl p-6" style={{ backgroundColor: 'var(--surface)' }} onClick={(e) => e.stopPropagation()}>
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
                      className="w-full mt-6 py-3 rounded-lg text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center" 
                      style={{ backgroundColor: 'var(--cta)', color: 'var(--text-primary)' }}>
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
                className="relative w-full max-w-sm rounded-2xl p-6 text-center" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }} onClick={(e) => e.stopPropagation()}>
                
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
                
                <button onClick={() => setShowMentorModal(false)} className="w-full py-2.5 rounded-lg text-sm font-bold text-white transition-transform hover:scale-105" style={{ backgroundColor: 'var(--success)' }}>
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
