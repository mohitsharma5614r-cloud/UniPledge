import { motion } from 'framer-motion';
import { Briefcase, MapPin, Clock, ArrowUpRight, Coffee, Heart, GraduationCap } from 'lucide-react';
import PageIntro from '@/components/PageIntro';

const openRoles = [
  {
    id: 1,
    title: 'Senior AI Engineer',
    department: 'Engineering',
    location: 'Remote (India/US)',
    type: 'Full-Time',
    description: 'Build the next generation of our autonomous Consultant-Killer AI agents.',
  },
  {
    id: 2,
    title: 'Growth & Affiliates Lead',
    department: 'Marketing',
    location: 'Remote (India)',
    type: 'Full-Time',
    description: 'Scale our FinTech loan marketplace and manage partnerships with Prodigy, MPOWER, etc.',
  },
  {
    id: 3,
    title: 'Student Success Advocate',
    department: 'Operations',
    location: 'Remote',
    type: 'Part-Time / Contract',
    description: 'Help students from low-income backgrounds navigate the visa and application process.',
  }
];

export default function Careers() {
  return (
    <div className="up-shell up-interior">
      <PageIntro label="Careers at UniPledge" title="Build for students around the world." description="Help students find universities, understand their options and make a plan for studying abroad." tone="navy" />

      {/* Why Join Us */}
      <section className="mb-12">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: Heart, title: 'Student impact', desc: 'Work on tools that help students make informed study abroad decisions.' },
            { icon: Coffee, title: 'Remote & Flexible', desc: 'Work from anywhere. We care about what you build, not when or where you log in.' },
            { icon: GraduationCap, title: 'Growth & Equity', desc: 'We are early stage. Join now to get significant equity and grow as the company scales globally.' },
          ].map((perk, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="up-panel p-5 sm:p-7">
              <div className="up-icon-tile mb-4">
                <perk.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mb-2 font-display text-3xl leading-none" style={{ color: 'var(--text-primary)' }}>{perk.title}</h3>
              <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{perk.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Open Roles */}
      <section className="mx-auto max-w-5xl">
        <h2 className="up-section-title mb-5" style={{ color: 'var(--text-primary)' }}>Open Positions</h2>
        
        <div className="space-y-4">
          {openRoles.map((role) => (
            <div key={role.id} className="up-panel p-5 hover:!border-[var(--up-blue)] sm:p-7">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--primary-color)]">{role.department}</span>
                  </div>
                  <h3 className="mb-2 font-display text-3xl leading-none" style={{ color: 'var(--text-primary)' }}>{role.title}</h3>
                  <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>{role.description}</p>
                  
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>
                      <MapPin className="w-4 h-4" /> {role.location}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>
                      <Clock className="w-4 h-4" /> {role.type}
                    </div>
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <a href={`mailto:careers@unipledge.ai?subject=${encodeURIComponent(role.title)}`} className="up-button up-button-outline">
                    Email about this role <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>

              </div>
            </div>
          ))}
        </div>

        <div className="up-panel mt-6 p-6 text-center sm:p-8">
          <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Don't see a fit?</h3>
          <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>We are always looking for passionate people. Send us an open application.</p>
          <a href="mailto:careers@unipledge.ai" className="font-semibold hover:underline" style={{ color: 'var(--primary-color)' }}>careers@unipledge.ai</a>
        </div>
      </section>

    </div>
  );
}
