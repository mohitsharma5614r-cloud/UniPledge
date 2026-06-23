import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, Bookmark, Star, MapPin } from 'lucide-react';
import { universities } from '@/data/universities';
import { UniversityDetailSheet } from '@/components/UniversityDetailSheet';

const filters = ['All', 'Italy', 'Germany', 'Canada', 'Computer Science', 'Engineering', 'Business', 'Under €5000', 'With Scholarship'];

export default function UniversityExplorer() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set());
  const [selectedUni, setSelectedUni] = useState<string | null>(null);

  const toggleBookmark = (id: string) => {
    setBookmarked((prev) => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); return next; });
  };

  const filtered = universities.filter((u) => {
    const matchesSearch = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.courses.some((c) => c.toLowerCase().includes(search.toLowerCase()));
    const matchesFilter = activeFilter === 'All' ||
      (activeFilter === 'Italy' && u.country === 'Italy') ||
      (activeFilter === 'Germany' && u.country === 'Germany') ||
      (activeFilter === 'Canada' && u.country === 'Canada') ||
      (activeFilter === 'Computer Science' && u.courses.some((c) => c.toLowerCase().includes('computer'))) ||
      (activeFilter === 'Engineering' && u.courses.some((c) => c.toLowerCase().includes('engineer'))) ||
      (activeFilter === 'Business' && u.courses.some((c) => c.toLowerCase().includes('business'))) ||
      (activeFilter === 'Under €5000' && u.tuition < 5000) ||
      (activeFilter === 'With Scholarship' && u.hasScholarship);
    return matchesSearch && matchesFilter;
  });

  const selectedUniversity = universities.find((u) => u.id === selectedUni);

  return (
    <div className="pt-20 px-4 pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Search */}
        <div className="sticky top-16 z-30 -mx-4 px-4 py-3" style={{ backgroundColor: 'var(--canvas)' }}>
          <div className="flex gap-2">
            <div className="flex-1 flex items-center rounded-xl px-4 h-12" style={{ backgroundColor: 'var(--surface)', border: '1.5px solid var(--border)' }}>
              <Search className="w-5 h-5 mr-3 flex-shrink-0" style={{ color: 'var(--text-tertiary)' }} />
              <input type="text" placeholder="Search universities, courses, countries..." className="flex-1 bg-transparent text-sm outline-none" style={{ color: 'var(--text-primary)' }} value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <button className="px-3 rounded-xl border flex items-center justify-center" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
              <SlidersHorizontal className="w-5 h-5" style={{ color: 'var(--text-secondary)' }} />
            </button>
          </div>

          {/* Filter Chips */}
          <div className="flex gap-2 mt-3 overflow-x-auto scrollbar-hide pb-1">
            {filters.map((f) => (
              <button key={f} onClick={() => setActiveFilter(f)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap flex-shrink-0 transition-all ${activeFilter === f ? 'text-white' : ''}`}
                style={activeFilter === f ? { backgroundColor: 'var(--primary-color)' } : { backgroundColor: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
          {filtered.map((uni, i) => (
            <motion.div key={uni.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="rounded-xl overflow-hidden cursor-pointer card-hover" style={{ backgroundColor: 'var(--surface)', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
              onClick={() => setSelectedUni(uni.id)}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={uni.image} alt={uni.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <button onClick={(e) => { e.stopPropagation(); toggleBookmark(uni.id); }}
                  className="absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.8)' }}>
                  <Bookmark className={`w-4 h-4 ${bookmarked.has(uni.id) ? 'fill-[var(--primary-color)] text-[var(--primary-color)]' : 'text-[var(--text-secondary)]'}`} />
                </button>
                <span className="absolute bottom-2 left-2 text-[10px] text-white/80 bg-black/30 px-2 py-0.5 rounded-full">Acceptance: {uni.acceptanceRate}%</span>
              </div>
              <div className="p-3">
                <h3 className="text-sm font-semibold line-clamp-1" style={{ color: 'var(--text-primary)' }}>{uni.name}</h3>
                <div className="flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3" style={{ color: 'var(--text-tertiary)' }} />
                  <span className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>{uni.city}, {uni.country}</span>
                </div>
                <div className="flex gap-1 mt-2 flex-wrap">
                  {uni.courses.slice(0, 2).map((c) => (
                    <span key={c} className="px-2 py-0.5 rounded-full text-[9px] font-medium" style={{ backgroundColor: 'var(--surface-secondary)', color: 'var(--text-secondary)' }}>{c}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs font-semibold" style={{ color: 'var(--primary-color)' }}>&#x20AC;{uni.tuition.toLocaleString()}/yr</span>
                  <div className="flex items-center gap-0.5">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{uni.rating}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Detail Sheet */}
        <UniversityDetailSheet 
          university={selectedUniversity || null} 
          isOpen={!!selectedUniversity} 
          onClose={() => setSelectedUni(null)} 
        />
      </div>
    </div>
  );
}
