import { motion } from 'framer-motion';
import { Globe, Users, ShieldCheck, Heart, Sparkles, Code2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-24" style={{ backgroundColor: 'var(--canvas)' }}>
      {/* Hero Section */}
      <section className="px-4 lg:px-8 max-w-7xl mx-auto mb-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 border" style={{ backgroundColor: 'var(--surface-secondary)', borderColor: 'var(--border)' }}>
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>Our Mission</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight" style={{ color: 'var(--text-primary)' }}>
            Making Global Education <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-600">Accessible to All</span>
          </h1>
          <p className="text-lg md:text-xl leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
            We believe that your background should not dictate your future. Whether you are from a farming family or a middle-class home, you deserve access to world-class education without paying predatory agents.
          </p>
        </motion.div>
      </section>

      {/* The Problem vs Our Solution */}
      <section className="px-4 lg:px-8 max-w-7xl mx-auto mb-24">
        <div className="grid md:grid-cols-2 gap-8">
          {/* The Problem */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="p-8 md:p-12 rounded-3xl bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30">
            <h2 className="text-2xl font-bold mb-4 text-red-800 dark:text-red-400">The Problem</h2>
            <p className="text-red-900/80 dark:text-red-300/80 leading-relaxed text-lg mb-6">
              Traditional educational consultants act as gatekeepers. They charge massive fees (up to ₹2 Lakhs) just to provide basic information, often pushing students toward low-tier universities that pay them secret commissions.
            </p>
            <ul className="space-y-3">
              {['Expensive fees lock out low-income students', 'Biased university recommendations', 'Hidden application charges'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-red-800 dark:text-red-400 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" /> {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* The Solution */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="p-8 md:p-12 rounded-3xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30">
            <h2 className="text-2xl font-bold mb-4 text-emerald-800 dark:text-emerald-400">Our Solution</h2>
            <p className="text-emerald-900/80 dark:text-emerald-300/80 leading-relaxed text-lg mb-6">
              An AI-powered "Consultant-Killer". We automate the entire study abroad process—from university shortlisting to SOP drafting and Visa prep—making it 100% free and unbiased for students.
            </p>
            <ul className="space-y-3">
              {['Completely free for students', 'AI-driven, unbiased shortlisting', 'Direct access to non-collateral loans'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-emerald-800 dark:text-emerald-400 font-medium">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" /> {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Backers / Microsoft */}
      <section className="bg-[var(--surface-secondary)] py-20 border-y border-[var(--border)] mb-24">
        <div className="px-4 lg:px-8 max-w-7xl mx-auto text-center">
          <p className="text-sm font-bold uppercase tracking-widest mb-8" style={{ color: 'var(--text-tertiary)' }}>Backed By the Best</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-80 hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-3 bg-[var(--surface)] px-6 py-4 rounded-2xl border shadow-sm" style={{ borderColor: 'var(--border)' }}>
              <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" className="w-8 h-8" />
              <div className="text-left">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Collaborated With</p>
                <p className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Microsoft Startups</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-4 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-display font-bold text-center mb-12" style={{ color: 'var(--text-primary)' }}>What Drives Us</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Heart, title: 'Student-First', desc: 'We never compromise a student\'s future for a commission. Transparency is our core metric.' },
            { icon: Globe, title: 'Global Access', desc: 'Democratizing education across borders. From rural villages to Ivy League campuses.' },
            { icon: Code2, title: 'AI-Powered', desc: 'Leveraging cutting-edge Artificial Intelligence to provide elite consultancy at zero cost.' },
          ].map((val, i) => (
            <div key={i} className="p-8 rounded-2xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center mb-6">
                <val.icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{val.title}</h3>
              <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-24 px-4 lg:px-8 max-w-4xl mx-auto text-center">
        <div className="p-12 rounded-3xl bg-gradient-to-br from-indigo-900 to-purple-900 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-display font-bold mb-4">Ready to start your journey?</h2>
            <p className="text-indigo-200 mb-8 max-w-xl mx-auto">Join thousands of students who bypassed expensive agents and took control of their future.</p>
            <Link to="/setup" className="inline-flex items-center gap-2 bg-white text-indigo-900 px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform shadow-xl">
              Get Started for Free <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
