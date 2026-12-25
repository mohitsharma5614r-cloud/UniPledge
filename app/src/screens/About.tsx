import { ArrowUpRight, Globe, GraduationCap, ListChecks, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageIntro from '@/components/PageIntro';

const steps = [
  { icon: GraduationCap, title: 'Find where to apply', description: 'Compare universities, courses and tuition across destinations.', to: '/explore' },
  { icon: Globe, title: 'Understand the costs', description: 'Explore scholarships and ways to fund tuition and living expenses.', to: '/funding' },
  { icon: ListChecks, title: 'Prepare for the move', description: 'Review visa steps and see what documents to gather.', to: '/visa' },
];

export default function About() {
  return (
    <div className="up-shell up-interior">
      <PageIntro label="About UniPledge" title="Study abroad with a clearer plan." description="UniPledge brings university research, funding options and application tools together for students planning a degree abroad." tone="navy">
        <Link to="/explore" className="up-button bg-[#fffaf3] text-[#0a1640] hover:bg-[#dce5fc]">Explore universities <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </PageIntro>

      <section aria-labelledby="about-mission" className="grid gap-5 md:grid-cols-[1fr_1.15fr]">
        <div className="up-panel p-6 sm:p-8">
          <h2 id="about-mission" className="up-section-title">Why we built UniPledge</h2>
          <p className="mt-4 leading-relaxed text-[var(--up-graphite)]">Picking a destination, comparing fees and keeping track of documents can feel overwhelming. Students from every background deserve a clear place to start.</p>
        </div>
        <div className="up-panel !bg-[var(--up-blue-soft)] p-6 sm:p-8">
          <span className="up-icon-tile !bg-[#f8faff]"><Sparkles size={22} aria-hidden="true" /></span>
          <h2 className="up-section-title mt-3">Help along the way</h2>
          <p className="mt-3 leading-relaxed text-[var(--up-graphite)]">Use the AI Consultant to organize your research and draft your application materials, or talk to a student mentor about their experience.</p>
          <Link to="/mentors" className="up-text-link mt-2">Meet the mentors <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 px-1 text-[var(--up-graphite)]">
        <p className="up-label">Collaborated with</p>
        <span className="text-sm font-medium">Microsoft Startups</span>
      </div>

      <section aria-labelledby="about-tools" className="mt-12">
        <h2 id="about-tools" className="up-section-title mb-5">Tools for each step</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, description, to }) => (
            <Link to={to} key={to} className="up-panel flex flex-col gap-3 p-5 hover:!border-[var(--up-blue)] sm:p-6">
              <span className="up-icon-tile"><Icon size={22} aria-hidden="true" /></span>
              <h3 className="font-display text-3xl leading-none">{title}</h3>
              <p className="text-sm leading-relaxed text-[var(--up-graphite)]">{description}</p>
              <ArrowUpRight className="mt-auto text-[var(--up-blue)]" size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
