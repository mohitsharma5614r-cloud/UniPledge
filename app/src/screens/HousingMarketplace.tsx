import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Shield, Star, Wifi, WashingMachine, UtensilsCrossed, Wind, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { housingListings } from '@/data/housing';

const featureIcons: Record<string, React.ElementType> = { Wifi, 'Washing Machine': WashingMachine, Kitchen: UtensilsCrossed, AC: Wind };
const filterPills = ['Near University', 'Under €500', 'Verified Only', 'No Deposit', 'Private Room', 'Bills Included'];

export default function HousingMarketplace() {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [selected, setSelected] = useState<string | null>(null);
  const [imgIndex, setImgIndex] = useState(0);
  
  const [selectedCountry, setSelectedCountry] = useState<string>('All Countries');
  const [selectedCity, setSelectedCity] = useState<string>('All Cities');

  // Extract unique countries and cities
  const countries = useMemo(() => ['All Countries', ...Array.from(new Set(housingListings.map(l => l.country).filter(Boolean)))], []);
  const cities = useMemo(() => {
    let filtered = housingListings;
    if (selectedCountry !== 'All Countries') {
      filtered = filtered.filter(l => l.country === selectedCountry);
    }
    return ['All Cities', ...Array.from(new Set(filtered.map(l => l.city).filter(Boolean)))];
  }, [selectedCountry]);

  // Filter listings
  const filteredListings = useMemo(() => {
    return housingListings.filter(l => {
      const matchCountry = selectedCountry === 'All Countries' || l.country === selectedCountry;
      const matchCity = selectedCity === 'All Cities' || l.city === selectedCity;
      return matchCountry && matchCity;
    });
  }, [selectedCountry, selectedCity]);

  // Handle country change
  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCountry(e.target.value);
    setSelectedCity('All Cities'); // Reset city when country changes
  };

  const listing = housingListings.find((l) => l.id === selected);

  return (
    <div className="pt-20 px-4 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-semibold" style={{ color: 'var(--text-primary)' }}>Housing Marketplace</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Find verified student accommodation</p>
          </div>
          
          {/* View Toggle */}
          <div className="flex gap-1 p-1 rounded-lg w-fit" style={{ backgroundColor: 'var(--surface-secondary)' }}>
            {(['list', 'map'] as const).map((v) => (
              <button key={v} onClick={() => setViewMode(v)}
                className={`px-4 py-1.5 rounded-md text-xs font-medium capitalize transition-all ${viewMode === v ? 'text-white' : ''}`}
                style={viewMode === v ? { backgroundColor: 'var(--primary-color)' } : { color: 'var(--text-tertiary)' }}>
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Country/City Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-4 p-4 rounded-xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4" style={{ color: 'var(--text-secondary)' }} />
            <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Location Filter:</span>
          </div>
          
          <select 
            value={selectedCountry} 
            onChange={handleCountryChange}
            className="px-3 py-1.5 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition-all bg-transparent"
            style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
          >
            {countries.map(c => (
              <option key={c as string} value={c as string} className="bg-[var(--surface)]">{c}</option>
            ))}
          </select>

          <select 
            value={selectedCity} 
            onChange={(e) => setSelectedCity(e.target.value)}
            className="px-3 py-1.5 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition-all bg-transparent"
            style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
            disabled={selectedCountry === 'All Countries' && cities.length === 1}
          >
            {cities.map(c => (
              <option key={c as string} value={c as string} className="bg-[var(--surface)]">{c}</option>
            ))}
          </select>
          
          <div className="text-xs font-medium ml-auto" style={{ color: 'var(--text-tertiary)' }}>
            Showing {filteredListings.length} listings
          </div>
        </div>

        {/* Quick Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide pb-1">
          {filterPills.map((f) => (
            <button key={f} className="px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap flex-shrink-0 border transition-colors hover:bg-[var(--surface-secondary)]"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
              {f}
            </button>
          ))}
        </div>

        {viewMode === 'list' ? (
          <div className="grid md:grid-cols-2 gap-4">
            {filteredListings.length > 0 ? filteredListings.map((listing, i) => (
              <motion.div key={listing.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                className="rounded-xl overflow-hidden cursor-pointer card-hover border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                onClick={() => { setSelected(listing.id); setImgIndex(0); }}>
                <div className="relative h-48">
                  <img src={listing.image} alt="" className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-semibold flex items-center gap-1"
                    style={{ backgroundColor: listing.scamRisk === 'low' ? 'rgba(16,185,129,0.9)' : listing.scamRisk === 'medium' ? 'rgba(245,158,11,0.9)' : 'rgba(239,68,68,0.9)', color: 'white' }}>
                    <Shield className="w-3 h-3" /> {listing.scamRisk} risk
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-display text-xl font-bold" style={{ color: 'var(--text-primary)' }}>&#x20AC;{listing.price}<span className="text-xs font-normal text-[var(--text-tertiary)]">/mo</span></p>
                      <p className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>+ &#x20AC;{listing.deposit} deposit</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-medium">{listing.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-sm font-medium mt-2" style={{ color: 'var(--text-primary)' }}>{listing.title}</h3>
                  <div className="flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3" style={{ color: 'var(--text-tertiary)' }} />
                    <span className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>{listing.city}, {listing.country} • {listing.distance}</span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    {listing.features.slice(0, 3).map((f) => {
                      const Icon = featureIcons[f] || Wifi;
                      return (
                        <div key={f} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                          <Icon className="w-4 h-4" style={{ color: 'var(--text-secondary)' }} />
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium ${listing.landlordVerified ? 'text-emerald-600' : 'text-[var(--text-tertiary)]'}`}
                      style={{ backgroundColor: listing.landlordVerified ? 'rgba(16,185,129,0.1)' : 'var(--surface-secondary)' }}>
                      {listing.landlordVerified ? 'Verified Landlord' : 'Unverified'}
                    </span>
                    <span className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>{listing.reviewCount} reviews</span>
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="col-span-2 p-12 text-center rounded-2xl border border-dashed" style={{ borderColor: 'var(--border)' }}>
                <p className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>No listings found</p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Try adjusting your location filters.</p>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-2xl overflow-hidden h-96 relative border" style={{ backgroundColor: 'var(--surface-secondary)', borderColor: 'var(--border)' }}>
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#ccc 1px, transparent 1px), linear-gradient(90deg, #ccc 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            {filteredListings.map((l, i) => (
              <div key={l.id} className="absolute w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white cursor-pointer shadow-lg hover:scale-110 transition-transform"
                style={{ backgroundColor: 'var(--primary-color)', left: `${20 + i * 15}%`, top: `${30 + (i % 3) * 20}%` }}
                onClick={() => setSelected(l.id)}>
                &#x20AC;{l.price}
              </div>
            ))}
          </div>
        )}

        {/* Detail Sheet */}
        <AnimatePresence>
          {listing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-end justify-center" onClick={() => setSelected(null)}>
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
              <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25 }}
                className="relative w-full max-w-lg rounded-t-2xl max-h-[85vh] overflow-y-auto" style={{ backgroundColor: 'var(--surface)' }} onClick={(e) => e.stopPropagation()}>
                <div className="relative h-56">
                  <img src={listing.image} alt="" className="w-full h-full object-cover" />
                  <button onClick={() => setSelected(null)} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center font-bold text-sm text-black">&#x2715;</button>
                  <div className="absolute bottom-3 right-3 flex gap-1">
                    <button onClick={() => setImgIndex(Math.max(0, imgIndex - 1))} className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-black"><ChevronLeft className="w-4 h-4" /></button>
                    <button onClick={() => setImgIndex(imgIndex + 1)} className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-black"><ChevronRight className="w-4 h-4" /></button>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-1">
                    <h2 className="font-display text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>{listing.title}</h2>
                    <p className="font-display text-xl font-bold" style={{ color: 'var(--primary-color)' }}>&#x20AC;{listing.price}<span className="text-sm font-normal">/mo</span></p>
                  </div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{listing.city}, {listing.country} • {listing.distance}</p>
                  <div className={`mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${listing.scamRisk === 'low' ? 'text-emerald-600' : listing.scamRisk === 'medium' ? 'text-amber-600' : 'text-red-600'}`}
                    style={{ backgroundColor: listing.scamRisk === 'low' ? 'rgba(16,185,129,0.1)' : listing.scamRisk === 'medium' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)' }}>
                    <Shield className="w-4 h-4" /> Scam Risk: {listing.scamRisk}
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Included Features</p>
                    <div className="flex flex-wrap gap-2">
                      {listing.features.map((f) => (
                        <span key={f} className="px-3 py-1.5 rounded-full text-xs border bg-[var(--surface-secondary)]" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>{f}</span>
                      ))}
                    </div>
                  </div>
                  <button className="w-full mt-6 py-4 rounded-xl text-sm font-bold transition-transform hover:scale-[1.02] shadow-lg" style={{ backgroundColor: 'var(--cta)', color: 'var(--text-primary)' }}>
                    Contact Verified Landlord
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
