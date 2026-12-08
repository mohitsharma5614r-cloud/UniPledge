import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Bookmark, ChevronDown, Compass, MapPin, Search } from 'lucide-react';
import { universities } from '@/data/universities';
import { UniversityDetailSheet } from '@/components/UniversityDetailSheet';
import CampusImage from '@/components/CampusImage';
import { useAppStore } from '@/store/useAppStore';
import './explorer.css';

const countries = Array.from(new Set(universities.map(({ country }) => country))).sort();
const filters = ['All', 'Computer Science', 'Engineering', 'Business', 'Under €5000', 'With Scholarship'];
const courseKeywords: Record<string, string> = { 'Computer Science': 'computer', Engineering: 'engineer', Business: 'business' };
const euro = new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

export default function UniversityExplorer() {
  const [params, setParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedUni, setSelectedUni] = useState<string | null>(null);
  const detailTrigger = useRef<HTMLButtonElement>(null);
  const bookmarks = useAppStore((state) => state.bookmarks);
  const toggleBookmark = useAppStore((state) => state.toggleBookmark);
  const saved = new Set(bookmarks.filter(({ type }) => type === 'university').map(({ id }) => id));
  const search = params.get('q') ?? '';
  const query = search.trim().toLowerCase();
  const countryParam = params.get('country');
  const country = countries.find((name) => name === countryParam) ?? '';
  const courseKeyword = courseKeywords[activeFilter];
  const selectedUniversity = universities.find((uni) => uni.id === selectedUni);
  const isFiltered = Boolean(search || country || activeFilter !== 'All');

  const filtered = universities.filter((uni) => {
    if (country && uni.country !== country) return false;
    const matchesQuery = [uni.name, uni.city, uni.country, ...uni.courses].some((value) => value.toLowerCase().includes(query));
    if (!matchesQuery) return false;
    if (courseKeyword) return uni.courses.some((course) => course.toLowerCase().includes(courseKeyword));
    if (activeFilter === 'Under €5000') return uni.tuition < 5000;
    if (activeFilter === 'With Scholarship') return uni.hasScholarship;
    return true;
  });

  function updateParam(name: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: name === 'q', preventScrollReset: true });
  }

  function clearFilters() {
    setActiveFilter('All');
    setParams({});
  }

  return (
    <div className="up-shell up-interior explorer">
      <header className="explorer-header">
        <Compass className="explorer-compass" size={230} strokeWidth={0.45} aria-hidden="true" />
        <p className="up-label">University explorer</p>
        <h1 className="up-display">Find your place.</h1>
        <p>Compare programs, tuition and funding across universities abroad.</p>
      </header>

      <div className="up-panel explorer-search p-4 sm:p-5" role="search" aria-label="University search">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(175px,0.28fr)]">
          <div className="min-w-0">
            <label htmlFor="university-search" className="explorer-field-label">University, course or city</label>
            <div className="relative">
              <Search size={19} className="pointer-events-none absolute left-4 top-[15px] text-[var(--up-blue)]" aria-hidden="true" />
              <input id="university-search" type="search" autoComplete="off" className="up-input pl-12" placeholder="e.g. data science or Dublin" value={search} onChange={(event) => updateParam('q', event.target.value)} />
            </div>
          </div>
          <div className="min-w-0">
            <label htmlFor="university-country" className="explorer-field-label">Country</label>
            <div className="relative">
              <select id="university-country" className="up-input appearance-none pr-10" value={country} onChange={(event) => updateParam('country', event.target.value)}>
                <option value="">All countries</option>
                {countries.map((name) => <option key={name}>{name}</option>)}
              </select>
              <ChevronDown size={17} className="pointer-events-none absolute right-4 top-[16px]" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by study area or funding">
          {filters.map((filter) => (
            <button type="button" className="up-filter" key={filter} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter}</button>
          ))}
        </div>
      </div>

      <div className="explorer-results">
        <p aria-live="polite">
          <strong>{filtered.length}</strong> {filtered.length === 1 ? 'university' : 'universities'}{country && ` in ${country}`}
        </p>
        {isFiltered && filtered.length > 0 && <button type="button" className="up-text-link" onClick={clearFilters}>Clear filters</button>}
      </div>

      {filtered.length ? (
        <div className="grid grid-cols-1 gap-4 min-[570px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((uni, index) => (
            <article key={uni.id} className="up-panel up-university-card relative flex min-w-0 flex-col overflow-hidden">
              <div className="explorer-card-image relative aspect-[1.65] overflow-hidden bg-[var(--up-periwinkle)]">
                <CampusImage src={uni.image} lazy={index >= 4} />
                {uni.photoCredit?.context && <span className="explorer-photo-context">{uni.photoCredit.context}</span>}
              </div>
              {uni.hasScholarship && <span className="explorer-scholarship">Scholarships</span>}
              <button type="button" className="up-circle explorer-save absolute right-3 top-3 z-10" aria-label={`Save ${uni.name}`} aria-pressed={saved.has(uni.id)} onClick={() => toggleBookmark('university', uni.id)}>
                <Bookmark size={18} fill={saved.has(uni.id) ? 'currentColor' : 'none'} aria-hidden="true" />
              </button>
              <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
                <p className="up-label !tracking-wide text-[var(--up-blue)]"><MapPin size={14} className="shrink-0" aria-hidden="true" /> {uni.city}, {uni.country}</p>
                <h2 className="font-display text-[29px] leading-none">
                  <button type="button" className="up-card-trigger text-left" onClick={(event) => {
                    detailTrigger.current = event.currentTarget;
                    setSelectedUni(uni.id);
                  }}>{uni.name}</button>
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {uni.courses.slice(0, 2).map((course) => <span className="rounded-full bg-[var(--surface-secondary)] px-2.5 py-1 text-[11px]" key={course}>{course}</span>)}
                </div>
                <div className="explorer-card-meta">
                  <span><small>Tuition per year</small><strong>{euro.format(uni.tuition)}</strong></span>
                  <span className="up-circle explorer-card-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="up-panel p-8 text-center sm:p-12">
          <h2 className="font-display text-4xl">No matching universities</h2>
          <p className="mt-2 text-sm text-[var(--up-graphite)]">Try a different search or clear the filters.</p>
          <button type="button" className="up-button up-button-outline mt-5" onClick={clearFilters}>Clear filters</button>
        </div>
      )}

      {selectedUniversity && <UniversityDetailSheet key={selectedUniversity.id} university={selectedUniversity} onClose={() => {
        setSelectedUni(null);
        window.requestAnimationFrame(() => detailTrigger.current?.focus());
      }} />}
    </div>
  );
}
