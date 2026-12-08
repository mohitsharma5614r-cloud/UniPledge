import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, ChevronDown, Compass, Globe2, MapPin, Plus, Search, Sparkles, TicketCheck, Wallet } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import './landing.css';

const shortcuts = [
  { icon: Wallet, title: 'Find scholarships', description: 'Filter awards by university and course', path: '/scholarships' },
  { icon: TicketCheck, title: 'Prepare for your visa', description: 'Check requirements by country', path: '/visa' },
  { icon: Globe2, title: 'Explore exchanges', description: 'Find funded short-term programs', path: '/exchanges' },
];

const destinations = [
  { name: 'Italy', image: '/images/palazzo-bo.webp', description: 'Padua, Milan & Rome' },
  { name: 'Ireland', image: '/images/trinity-college.webp', description: 'Dublin & Galway' },
  { name: 'Germany', image: '/images/heidelberg.webp', description: 'Munich, Berlin & Aachen' },
];

const photoCredits = [
  { title: 'Archiginnasio in Bologna', source: 'Archiginnasio_in_Bologna_02.jpg', author: 'WanderingTrad', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0' },
  { title: 'Palazzo Bo, Padua', source: 'Palazzo_Bo_(Padua).jpg', author: 'Didier Descouens', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0' },
  { title: 'Trinity College, Dublin', source: 'Dublin_Trinity_College_BW_2025-09-09_12-34-38_stitch.jpg', author: 'Berthold Werner', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0' },
  { title: 'Heidelberg panorama', source: 'Heidelberg_Panorama.jpg', author: 'GTI', license: 'CC BY 3.0', licensePath: 'by/3.0' },
];

const tools = [
  { icon: Wallet, title: 'Make a funding plan', description: 'Find ways to pay for tuition, housing and living costs.', link: 'Open the funding guide', path: '/funding', className: 'landing-tool-funding' },
  { icon: BookOpen, title: 'Talk to a student', description: 'Ask a mentor what to expect before and after the move.', link: 'Meet the mentors', path: '/mentors', className: 'landing-tool-mentors' },
];

const questions = [
  { question: 'Can I explore without an account?', answer: 'Yes. You can browse universities, scholarships, exchange programs and visa guides without signing up. Create an account to use your dashboard, application tracker and AI tools.' },
  { question: 'What can the AI Consultant help me with?', answer: 'It can help you organize your academic goals and draft a statement of purpose. Review and personalize the draft before sending it to a university.' },
  { question: 'How do I find scholarships for a specific course?', answer: 'Open Scholarships and choose a country, university and course category. Each listing includes eligibility information and application steps. Check the provider’s official page for its latest requirements and dates.' },
];

export default function Landing() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const startPath = user ? '/dashboard' : '/auth?mode=signup';

  function searchUniversities(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const params = new URLSearchParams();
    const query = fields.get('q')?.toString().trim();
    const country = fields.get('country')?.toString();

    if (query) params.set('q', query);
    if (country) params.set('country', country);
    navigate({ pathname: '/explore', search: params.toString() });
  }

  return (
    <div className="landing">
      <section className="up-shell landing-opening" aria-labelledby="landing-title">
        <div className="landing-hero">
          <picture className="landing-hero-image">
            <source media="(max-width: 700px)" srcSet="/images/archiginnasio-mobile.webp" />
            <img src="/images/archiginnasio.webp" alt="The arcaded courtyard of the historic Archiginnasio in Bologna" width="1200" height="800" fetchPriority="high" />
          </picture>

          <div className="landing-hero-content">
            <p className="up-label landing-eyebrow"><Compass size={17} aria-hidden="true" /> Your study abroad guide</p>
            <h1 id="landing-title">The world is <em>your campus.</em></h1>
            <p className="landing-hero-description">Compare universities, find scholarships, and plan your move abroad.</p>
            <div className="landing-hero-actions">
              <a href="#university-finder" className="up-button landing-hero-button">Find a university <ArrowDown size={16} aria-hidden="true" /></a>
              <a className="up-text-link" href="#planning-tools">How it works <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
          </div>

          <Link to="/explore?country=Italy" className="landing-hero-destination">
            <MapPin size={16} aria-hidden="true" />
            Bologna, Italy
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <form id="university-finder" className="landing-finder" role="search" aria-label="University finder" onSubmit={searchUniversities} tabIndex={-1}>
          <div className="landing-finder-field">
            <Search size={20} aria-hidden="true" />
            <div>
              <label htmlFor="landing-search">What do you want to study?</label>
              <input id="landing-search" name="q" type="search" autoComplete="off" placeholder="Course, university or city" />
            </div>
          </div>
          <div className="landing-finder-field landing-finder-destination">
            <MapPin size={20} aria-hidden="true" />
            <div>
              <label htmlFor="landing-country">Destination</label>
              <select id="landing-country" name="country" defaultValue="">
                <option value="">All countries</option>
                <optgroup label="Featured destinations">
                  {destinations.map(({ name }) => <option key={name}>{name}</option>)}
                </optgroup>
              </select>
            </div>
            <ChevronDown size={16} className="landing-finder-chevron" aria-hidden="true" />
          </div>
          <button type="submit" className="up-button up-button-blue">Search universities <ArrowUpRight size={16} aria-hidden="true" /></button>
        </form>
      </section>

      <section className="up-shell landing-section landing-destination-section" aria-labelledby="destinations-title">
        <div className="landing-section-heading">
          <div>
            <p className="up-label">Study destinations</p>
            <h2 id="destinations-title" className="up-display">Where could you go?</h2>
          </div>
          <Link to="/explore" className="up-text-link">View all destinations <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="landing-destinations">
          {destinations.map(({ name, image, description }) => (
            <Link to={`/explore?country=${encodeURIComponent(name)}`} className="landing-destination" key={name}>
              <img src={image} alt="" width="420" height="309" loading="lazy" decoding="async" />
              <div className="landing-destination-info">
                <div><h3>{name}</h3><p>{description}</p></div>
                <span className="up-circle" aria-hidden="true"><ArrowUpRight size={20} /></span>
              </div>
            </Link>
          ))}
        </div>
        <nav className="landing-shortcuts" aria-label="Study abroad essentials">
          {shortcuts.map(({ icon: Icon, title, description, path }) => (
            <Link className="landing-shortcut" key={path} to={path}>
              <span className="up-icon-tile"><Icon size={22} strokeWidth={1.55} aria-hidden="true" /></span>
              <span><strong>{title}</strong><small>{description}</small></span>
              <ArrowUpRight className="landing-shortcut-arrow" size={17} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </section>

      <section className="landing-tools" id="planning-tools" aria-labelledby="tools-title">
        <div className="up-shell landing-section">
          <div className="landing-section-heading">
            <div>
              <p className="up-label">Your planning toolkit</p>
              <h2 id="tools-title" className="up-display">From someday to departure.</h2>
            </div>
          </div>
          <div className="landing-tools-grid">
            <article className="landing-tool landing-tool-feature">
              <div className="landing-orbits" aria-hidden="true"><span /><span /><span /><Compass size={92} strokeWidth={0.65} /></div>
              <span className="up-icon-tile"><Sparkles size={23} strokeWidth={1.5} aria-hidden="true" /></span>
              <div>
                <h3>Build your study plan</h3>
                <p>Turn your profile and goals into a roadmap. Draft a statement of purpose in your own voice.</p>
                <Link to="/ai-consultant" className="up-text-link">Try the AI Consultant <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
            </article>
            {tools.map(({ icon: Icon, title, description, link, path, className }) => (
              <article className={`landing-tool ${className}`} key={path}>
                <span className="up-icon-tile"><Icon size={23} strokeWidth={1.5} aria-hidden="true" /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link to={path} className="up-text-link">{link} <ArrowUpRight size={17} aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="up-shell landing-section landing-faq" aria-labelledby="faq-title">
        <div><p className="up-label">FAQ</p><h2 id="faq-title" className="up-display">Good to know.</h2></div>
        <div className="landing-questions">
          {questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<Plus size={20} strokeWidth={1.5} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="up-shell landing-cta" aria-labelledby="landing-cta-title">
        <div>
          <h2 id="landing-cta-title" className="up-display">Ready to make a plan?</h2>
          <p>Keep your applications and next steps in one place.</p>
        </div>
        <Link to={startPath} className="up-button">{user ? 'Open your dashboard' : 'Create your account'} <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </section>

      <details className="up-shell landing-credits">
        <summary>Photo credits</summary>
        <ul>
          {photoCredits.map(({ title, source, author, license, licensePath }) => (
            <li key={source}>
              <a href={`https://commons.wikimedia.org/wiki/File:${source}`}>{title}</a> by {author}, licensed under{' '}
              <a href={`https://creativecommons.org/licenses/${licensePath}/`}>{license}</a>.
            </li>
          ))}
        </ul>
        <p>Photos were resized and cropped for this layout.</p>
      </details>
    </div>
  );
}
