import { motion } from 'framer-motion';
import { Briefcase, MapPin, Clock, ArrowRight, Zap, Coffee, Heart, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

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
    <div className="min-h-screen pt-24 pb-24" style={{ backgroundColor: 'var(--canvas)' }}>
      {/* Hero Section */}
      <section className="px-4 lg:px-8 max-w-7xl mx-auto mb-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 border" style={{ backgroundColor: 'var(--surface-secondary)', borderColor: 'var(--border)' }}>
            <Zap className="w-4 h-4 text-orange-500" />
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>We're Hiring</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight" style={{ color: 'var(--text-primary)' }}>
            Build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">Robinhood</span> of Education
          </h1>
          <p className="text-lg md:text-xl leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
            Join our mission to democratize global education. We are a fast-growing, Microsoft-backed startup replacing expensive educational consultants with powerful AI.
          </p>
        </motion.div>
      </section>

      {/* Why Join Us */}
      <section className="px-4 lg:px-8 max-w-7xl mx-auto mb-24">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Heart, title: 'Massive Impact', desc: 'Every line of code you write directly helps a student save ₹2 Lakhs and achieve their dream of studying abroad.' },
            { icon: Coffee, title: 'Remote & Flexible', desc: 'Work from anywhere. We care about what you build, not when or where you log in.' },
            { icon: GraduationCap, title: 'Growth & Equity', desc: 'We are early stage. Join now to get significant equity and grow as the company scales globally.' },
          ].map((perk, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl border transition-all hover:shadow-lg" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
              <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center mb-6">
                <perk.icon className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{perk.title}</h3>
              <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{perk.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Open Roles */}
      <section className="px-4 lg:px-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-display font-bold mb-8" style={{ color: 'var(--text-primary)' }}>Open Positions</h2>
        
        <div className="space-y-4">
          {openRoles.map((role) => (
            <div key={role.id} className="p-6 md:p-8 rounded-2xl border transition-all hover:border-[var(--primary-color)] group" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--primary-color)]">{role.department}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700" />
                    <span className="text-xs font-semibold text-[var(--success)]">Actively Hiring</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{role.title}</h3>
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
                  <button className="w-full md:w-auto px-6 py-3 rounded-xl font-bold transition-all border border-[var(--border)] group-hover:bg-[var(--primary-color)] group-hover:text-white group-hover:border-transparent flex items-center justify-center gap-2 text-[var(--text-secondary)]">
                    Apply Now <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 rounded-2xl border border-dashed text-center" style={{ backgroundColor: 'var(--surface-secondary)', borderColor: 'var(--border)' }}>
          <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Don't see a fit?</h3>
          <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>We are always looking for passionate people. Send us an open application.</p>
          <a href="mailto:careers@unipledge.ai" className="font-semibold hover:underline" style={{ color: 'var(--primary-color)' }}>careers@unipledge.ai</a>
        </div>
      </section>

    </div>
  );
}
