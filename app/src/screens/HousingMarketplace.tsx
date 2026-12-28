import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Shield, Star, Wifi, WashingMachine, UtensilsCrossed, Wind, ChevronLeft, ChevronRight, ArrowUpRight, BadgeCheck, Check } from 'lucide-react';
import { housingListings } from '@/data/housing';
import PageIntro from '@/components/PageIntro';
import { morph, morphName } from '@/lib/morph';

const featureIcons: Record<string, React.ElementType> = { Wifi, 'Washing Machine': WashingMachine, Kitchen: UtensilsCrossed, AC: Wind };

const riskLabel = { low: 'Low risk', medium: 'Medium risk', high: 'High risk' };
const riskBadge = { low: 'up-badge-good', medium: 'up-badge-warn', high: 'up-badge-bad' };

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
    <div className="up-shell up-interior">
      <PageIntro scene="house" label="Student housing" title="Find a place to live." description="Browse rental listings by country and city, and compare rent, deposits and included amenities." tone="navy" />

      <div className="up-panel mb-6 grid items-end gap-4 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-[1fr_1fr_auto]">
        <div>
          <label htmlFor="housing-country" className="up-form-label">Country</label>
          <select id="housing-country" className="up-input" value={selectedCountry} onChange={handleCountryChange}>
            {countries.map((country) => <option key={country} value={country}>{country}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="housing-city" className="up-form-label">City</label>
          <select id="housing-city" className="up-input" value={selectedCity}
            onChange={(event) => setSelectedCity(event.target.value)} disabled={selectedCountry === 'All Countries' && cities.length === 1}>
            {cities.map((city) => <option key={city} value={city}>{city}</option>)}
          </select>
        </div>
        <div role="group" aria-label="Listing view" className="flex flex-wrap gap-2 sm:col-span-2 lg:col-span-1">
          {(['list', 'map'] as const).map((view) => (
            <button type="button" className="up-filter" aria-pressed={viewMode === view} key={view} onClick={() => morph(() => setViewMode(view))}>
              {view === 'list' ? 'List' : 'Map'}
            </button>
          ))}
        </div>
      </div>

      <p className="up-label mb-4 text-[var(--up-graphite)]" aria-live="polite">
        {filteredListings.length} {filteredListings.length === 1 ? 'listing' : 'listings'}
      </p>
      <div>
        {viewMode === 'list' ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredListings.length > 0 ? filteredListings.map((listing, i) => (
              <motion.div key={listing.id} style={morphName(listing.id, i)}
                className="up-panel up-university-card up-lift relative overflow-hidden">
                <div className="relative aspect-[1.7] bg-[var(--up-periwinkle)]">
                  <img src={listing.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  <span className={`up-badge absolute left-3 top-3 ${riskBadge[listing.scamRisk]}`}>
                    <Shield size={14} aria-hidden="true" /> {riskLabel[listing.scamRisk]}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-2xl font-bold text-[var(--up-ink)]">€{listing.price}<span className="text-sm font-medium text-[var(--up-graphite)]"> / month</span></p>
                    <span className="flex items-center gap-1 text-sm font-semibold text-[var(--up-ink)]">
                      <Star size={15} className="fill-amber-400 text-amber-400" aria-hidden="true" /> {listing.rating}
                      <span className="font-medium text-[var(--text-tertiary)]">({listing.reviewCount})</span>
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-tertiary)]">€{listing.deposit} deposit</p>
                  <h2 className="up-title mt-3">
                    <button type="button" className="up-card-trigger text-left" onClick={() => { setSelected(listing.id); setImgIndex(0); }}>{listing.title}</button>
                  </h2>
                  <p className="up-meta mt-1.5"><MapPin size={16} aria-hidden="true" /> {listing.city}, {listing.country}. {listing.distance}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {listing.features.slice(0, 3).map((feature) => {
                      const Icon = featureIcons[feature] || Check;
                      return <span key={feature} className="up-badge"><Icon size={14} aria-hidden="true" /> {feature}</span>;
                    })}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[var(--up-rule)] pt-3.5 text-sm font-semibold">
                    <span className={`flex items-center gap-1.5 ${listing.landlordVerified ? 'text-[var(--success)]' : 'text-[var(--up-graphite)]'}`}>
                      {listing.landlordVerified && <BadgeCheck size={17} aria-hidden="true" />}
                      {listing.landlordVerified ? 'Verified landlord' : 'Landlord not verified'}
                    </span>
                    <ArrowUpRight size={18} className="text-[var(--up-blue)]" aria-hidden="true" />
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="col-span-full rounded-2xl border border-dashed p-8 text-center sm:p-12" style={{ borderColor: 'var(--border)' }}>
                <p className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>No listings found</p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Try adjusting your location filters.</p>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-2xl overflow-hidden h-96 relative border" style={{ backgroundColor: 'var(--surface-secondary)', borderColor: 'var(--border)' }}>
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#ccc 1px, transparent 1px), linear-gradient(90deg, #ccc 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            {filteredListings.map((l, i) => (
              <button type="button" aria-label={l.title} key={l.id} className="up-pin absolute min-h-[36px] rounded-full px-3 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105"
                style={{ animationDelay: `${i * 70}ms`, backgroundColor: 'var(--primary-color)', left: `${4 + (i * 70) / Math.max(filteredListings.length - 1, 1)}%`, top: `${30 + (i % 3) * 20}%` }}
                onClick={() => setSelected(l.id)}>
                &#x20AC;{l.price}
              </button>
            ))}
          </div>
        )}

        {/* Detail Sheet */}
        <AnimatePresence>
          {listing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-end justify-center" onClick={() => setSelected(null)}>
              <div className="absolute inset-0 bg-[#0a1640]/50 backdrop-blur-sm" />
              <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25 }}
                className="relative w-full max-w-lg rounded-t-[26px] sm:mb-6 sm:rounded-[26px] max-h-[85vh] overflow-y-auto" style={{ backgroundColor: 'var(--surface)' }} onClick={(e) => e.stopPropagation()}>
                <div className="relative h-56">
                  <img src={listing.image} alt="" className="w-full h-full object-cover" />
                  <button type="button" aria-label="Close listing" onClick={() => setSelected(null)} className="absolute top-3 right-3 w-11 h-11 rounded-full bg-white/80 flex items-center justify-center font-bold text-sm text-black">&#x2715;</button>
                  <div className="absolute bottom-3 right-3 flex gap-1">
                    <button type="button" aria-label="Previous photo" onClick={() => setImgIndex(Math.max(0, imgIndex - 1))} className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-black"><ChevronLeft className="w-4 h-4" /></button>
                    <button type="button" aria-label="Next photo" onClick={() => setImgIndex(imgIndex + 1)} className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-black"><ChevronRight className="w-4 h-4" /></button>
                  </div>
                </div>
                <div className="p-5">
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>{listing.title}</h2>
                    <p className="font-display text-xl font-bold" style={{ color: 'var(--primary-color)' }}>&#x20AC;{listing.price}<span className="text-sm font-normal">/mo</span></p>
                  </div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{listing.city}, {listing.country} • {listing.distance}</p>
                  <div className={`up-badge mt-3 ${riskBadge[listing.scamRisk]}`}>
                    <Shield className="w-4 h-4" /> {riskLabel[listing.scamRisk]}
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>What’s included</p>
                    <div className="flex flex-wrap gap-2">
                      {listing.features.map((f) => (
                        <span key={f} className="px-3 py-1.5 rounded-full text-xs border bg-[var(--surface-secondary)]" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>{f}</span>
                      ))}
                    </div>
                  </div>
                  <button type="button" className="up-button up-button-blue mt-6 w-full">
                    Contact landlord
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
