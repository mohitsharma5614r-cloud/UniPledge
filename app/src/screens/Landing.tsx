import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Compass, Globe2, GraduationCap, MapPin, Plus, ScanLine, Sparkles, TicketCheck, Wallet } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import './landing.css';

const shortcuts = [
  { icon: GraduationCap, title: 'Find a university', description: 'Compare courses and tuition', path: '/explore' },
  { icon: Wallet, title: 'Find funding', description: 'Browse grants and scholarships', path: '/scholarships' },
  { icon: TicketCheck, title: 'Prepare for your visa', description: 'See country-specific guides', path: '/visa' },
];

const destinations = [
  { name: 'Italy', image: '/images/uni-padua.jpg', description: 'Padua, Milan, Rome & more' },
  { name: 'Ireland', image: '/tcd.jpg', description: 'Dublin, Galway & more' },
  { name: 'Germany', image: '/images/atlas-germany.webp', description: 'Munich, Berlin, Aachen & more' },
];

const tools = [
  { icon: Wallet, title: 'Make a funding plan', description: 'Find scholarships and learn how to budget for tuition and living costs.', link: 'Open the funding guide', path: '/funding', className: 'landing-tool-funding' },
  { icon: BookOpen, title: 'Talk to a student', description: 'Connect with mentors who have made the move and can tell you what to expect.', link: 'Meet the mentors', path: '/mentors', className: 'landing-tool-mentors' },
];

const questions = [
  { question: 'Can I explore without an account?', answer: 'Yes. You can browse universities, scholarships, exchange programs and visa guides without signing up. Create an account to use your dashboard, application tracker and AI tools.' },
  { question: 'What can the AI Consultant help me with?', answer: 'It can help you organize your academic goals and draft a statement of purpose. Review and personalize the draft before sending it to a university.' },
  { question: 'How do I find scholarships for a specific course?', answer: 'Open Scholarships and choose a country, university and course category. Each listing includes eligibility information and application steps. Check the provider’s official page for its latest requirements and dates.' },
];

export default function Landing() {
  const { user } = useAuth();
  const startPath = user ? '/dashboard' : '/auth?mode=signup';

  return (
    <div className="landing">
      <section className="up-shell landing-hero" aria-labelledby="landing-title">
        <div className="landing-hero-content">
          <p className="up-label landing-eyebrow"><Globe2 size={16} aria-hidden="true" /> The study abroad guide</p>
          <h1 id="landing-title">The world is <em>your campus.</em></h1>
          <p className="landing-hero-description">Find universities that fit, discover ways to fund your degree, and plan your move abroad. UniPledge brings it all together.</p>
          <div className="landing-hero-actions">
            <Link to="/explore" className="up-button up-button-blue">Explore universities <ArrowUpRight size={17} /></Link>
            <a className="up-text-link" href="#planning-tools">How it works <ArrowDown size={16} /></a>
          </div>
        </div>

        <figure className="landing-hero-figure">
          <picture className="landing-hero-image">
            <source srcSet="/images/campus-courtyard-small.webp 640w, /images/campus-courtyard.webp 1200w" sizes="(max-width: 760px) 94vw, 48vw" type="image/webp" />
            <img src="/images/campus-courtyard.webp" alt="Students with books meeting in a sunlit university courtyard" width="1200" height="1200" fetchPriority="high" />
          </picture>
          <figcaption className="landing-photo-label"><MapPin size={14} aria-hidden="true" /> Inspired by Bologna, Italy</figcaption>
          <span className="landing-compass" aria-hidden="true"><Compass strokeWidth={0.9} /></span>
        </figure>
      </section>

      <nav className="up-shell landing-shortcuts" aria-label="Study abroad essentials">
        {shortcuts.map(({ icon: Icon, title, description, path }) => (
          <Link className="landing-shortcut" key={path} to={path}>
            <span className="up-icon-tile"><Icon size={22} strokeWidth={1.55} aria-hidden="true" /></span>
            <span><strong>{title}</strong><small>{description}</small></span>
            <ArrowUpRight className="landing-shortcut-arrow" size={17} aria-hidden="true" />
          </Link>
        ))}
      </nav>

      <section className="up-shell landing-section" aria-labelledby="destinations-title">
        <div className="landing-section-heading">
          <div>
            <p className="up-label">Study destinations</p>
            <h2 id="destinations-title" className="up-display">Where could you go?</h2>
          </div>
          <Link to="/explore" className="up-text-link">View all destinations <ArrowRight size={17} /></Link>
        </div>
        <div className="landing-destinations">
          {destinations.map(({ name, image, description }) => (
            <Link to={`/explore?country=${encodeURIComponent(name)}`} className="landing-destination" key={name}>
              <div className="landing-destination-image"><img src={image} alt="" width="420" height="309" loading="lazy" decoding="async" /></div>
              <div className="landing-destination-info">
                <div><h3>{name}</h3><p>{description}</p></div>
                <span className="up-circle" aria-hidden="true"><ArrowUpRight size={20} /></span>
              </div>
            </Link>
          ))}
        </div>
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
              <div className="landing-orbits" aria-hidden="true"><span /><span /><span /><Compass size={77} strokeWidth={0.7} /></div>
              <span className="up-icon-tile"><Sparkles size={23} strokeWidth={1.5} aria-hidden="true" /></span>
              <div>
                <h3>Build your study plan</h3>
                <p>Turn your profile and goals into a roadmap. Then draft a statement of purpose in your own voice.</p>
                <Link to="/ai-consultant" className="up-text-link">Try the AI Consultant <ArrowUpRight size={17} /></Link>
              </div>
            </article>
            {tools.map(({ icon: Icon, title, description, link, path, className }) => (
              <article className={`landing-tool ${className}`} key={path}>
                <span className="up-icon-tile"><Icon size={23} strokeWidth={1.5} aria-hidden="true" /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link to={path} className="up-text-link">{link} <ArrowUpRight size={17} /></Link>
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
          <p className="up-label"><ScanLine size={16} aria-hidden="true" /> Your UniPledge workspace</p>
          <h2 id="landing-cta-title" className="up-display">Make it a plan.</h2>
          <p>Keep your applications and next steps in one place.</p>
        </div>
        <Link to={startPath} className="up-button">{user ? 'Open your dashboard' : 'Create your account'} <ArrowUpRight size={17} /></Link>
      </section>
    </div>
  );
}
