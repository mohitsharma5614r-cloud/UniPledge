import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, BookOpen, Globe2, ShieldCheck, Zap, ChevronRight, GraduationCap, Users, FileText, Check, Star } from 'lucide-react';
import { universities } from '@/data/universities';

const fadeUp: any = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export default function Landing() {
  return (
    <div className="overflow-hidden" style={{ backgroundColor: 'var(--canvas)', color: 'var(--text-primary)' }}>
      
      {/* 
        ========================================
        HERO SECTION - Clean, Minimalist, Stripe/Linear style
        ========================================
      */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Subtle background glow, not overpowering */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-500/5 blur-[120px] pointer-events-none rounded-full" />
        
        <motion.div variants={stagger} initial="hidden" animate="visible" className="relative z-10 w-full max-w-4xl mx-auto">
          
          <motion.div variants={fadeUp} className="mb-8">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border bg-zinc-50 dark:bg-zinc-900/50 text-xs font-semibold tracking-wide text-purple-600 dark:text-purple-400" style={{ borderColor: 'var(--border)' }}>
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
              UniPledge 2.0 is now live
            </span>
          </motion.div>

          <motion.h1 variants={fadeUp} className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] mb-6">
            Study abroad,<br className="hidden sm:block"/> without the guesswork.
          </motion.h1>

          <motion.p variants={fadeUp} className="text-lg sm:text-xl max-w-2xl mx-auto mb-10" style={{ color: 'var(--text-secondary)' }}>
            The all-in-one platform to discover top universities, secure hidden scholarships, and navigate visa processes with elite alumni guidance.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
            <Link to="/setup" className="w-full sm:w-auto px-6 py-3 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black font-semibold shadow-sm hover:scale-[1.02] transition-transform flex items-center justify-center gap-2">
              Get Started for Free
            </Link>
            <Link to="/explore" className="w-full sm:w-auto px-6 py-3 rounded-xl border bg-white dark:bg-black font-semibold hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors flex items-center justify-center gap-2" style={{ borderColor: 'var(--border)' }}>
              Explore Universities <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Product Mockup / Dashboard Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 w-full max-w-5xl mx-auto relative z-10"
        >
          <div className="rounded-2xl border bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden" style={{ borderColor: 'var(--border)' }}>
            {/* Fake Browser Header */}
            <div className="h-12 border-b bg-zinc-50 dark:bg-zinc-900/50 flex items-center px-4 gap-2" style={{ borderColor: 'var(--border)' }}>
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="mx-auto w-64 h-6 rounded-md bg-white dark:bg-zinc-800 border flex items-center justify-center" style={{ borderColor: 'var(--border)' }}>
                <span className="text-[10px] text-zinc-400 font-medium">unipledge.com/dashboard</span>
              </div>
            </div>
            {/* Fake Dashboard Content */}
            <div className="p-8 grid md:grid-cols-3 gap-6 bg-zinc-50/50 dark:bg-zinc-950/50">
              <div className="md:col-span-2 space-y-6">
                <div className="h-32 rounded-xl border bg-white dark:bg-zinc-900 p-6 flex flex-col justify-center" style={{ borderColor: 'var(--border)' }}>
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center"><Globe2 className="w-5 h-5 text-purple-600 dark:text-purple-400" /></div>
                    <div>
                      <h4 className="font-bold text-lg">Application Status</h4>
                      <p className="text-sm text-zinc-500">University of Padua • Data Science</p>
                    </div>
                  </div>
                  <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2 rounded-full mt-4 overflow-hidden">
                    <div className="bg-purple-500 w-[75%] h-full rounded-full"></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="min-h-[6rem] rounded-xl border bg-white dark:bg-zinc-900 p-3 sm:p-4 flex flex-col justify-center" style={{ borderColor: 'var(--border)' }}>
                    <p className="text-[10px] sm:text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1 leading-tight">Scholarships Found</p>
                    <p className="text-lg sm:text-2xl font-bold">12 Matches</p>
                  </div>
                  <div className="min-h-[6rem] rounded-xl border bg-white dark:bg-zinc-900 p-3 sm:p-4 flex flex-col justify-center" style={{ borderColor: 'var(--border)' }}>
                    <p className="text-[10px] sm:text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1 leading-tight">Visa Success</p>
                    <p className="text-lg sm:text-2xl font-bold text-emerald-500">98%</p>
                  </div>
                </div>
              </div>
              <div className="h-full rounded-xl border bg-white dark:bg-zinc-900 p-6" style={{ borderColor: 'var(--border)' }}>
                <h4 className="font-bold mb-4">Upcoming Deadlines</h4>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0"></div>
                      <div>
                        <p className="text-sm font-semibold">Submit Transcripts</p>
                        <p className="text-xs text-zinc-500">In 3 days</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 
        ========================================
        LOGOS SECTION
        ========================================
      */}
      <section className="py-12 border-y bg-zinc-50 dark:bg-zinc-900/20" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-8">Our students study at top institutions</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
            {/* Clean, typographic logos */}
            <span className="text-xl md:text-2xl font-serif font-bold tracking-tight">Stanford University</span>
            <span className="text-xl md:text-2xl font-sans font-black tracking-tighter uppercase">MIT</span>
            <span className="text-xl md:text-2xl font-serif italic font-medium">Politecnico di Milano</span>
            <span className="text-xl md:text-2xl font-sans font-bold tracking-tight">TU Munich</span>
          </div>
        </div>
      </section>

      {/* 
        ========================================
        FEATURES - High fidelity, clean grid
        ========================================
      */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Everything you need to succeed.</h2>
          <p className="text-lg max-w-2xl" style={{ color: 'var(--text-secondary)' }}>A complete toolkit designed to replace traditional agencies, providing unbiased data and expert tools.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Search, title: 'Unbiased Database', desc: 'Search across 500+ global universities. We don\'t take commissions from universities, so our data is 100% objective.' },
            { icon: FileText, title: 'Auto SOP Generator', desc: 'Craft compelling Statements of Purpose using our AI trained on thousands of successful Ivy League applications.' },
            { icon: Zap, title: 'Scholarship Matcher', desc: 'Instantly find regional and university-specific grants that match your exact academic and financial profile.' },
            { icon: Users, title: 'Elite Alumni Mentors', desc: 'Book 1-on-1 sessions with students already studying your exact course at your target university.' },
            { icon: ShieldCheck, title: 'Visa Simulator', desc: 'Practice your interview and get exact financial document checklists to ensure a 0% rejection rate.' },
            { icon: GraduationCap, title: 'Loan Marketplace', desc: 'Compare and apply for education loans from top providers with the lowest interest rates.' }
          ].map((feat, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl border bg-white dark:bg-zinc-950/50 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-5">
                <feat.icon className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />
              </div>
              <h3 className="text-lg font-bold mb-2">{feat.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 
        ========================================
        DATA DRIVEN SECTION
        ========================================
      */}
      <section className="py-24 border-y bg-zinc-50 dark:bg-zinc-900/20" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">Built on hard data, not agency promises.</h2>
              <p className="text-lg mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Traditional consultants push you towards universities that pay them commissions. UniPledge uses raw data to match you with programs where you actually have the highest chance of acceptance and funding.
              </p>
              <ul className="space-y-4">
                {[
                  'Real-time acceptance rate calculations',
                  'Accurate living cost and tuition breakdown',
                  'Verified scholarship deadlines and amounts',
                  'Authentic post-study work visa success rates'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Abstract Data Visualization */}
            <div className="relative h-[400px] rounded-2xl border bg-white dark:bg-zinc-950 p-6 flex flex-col justify-between overflow-hidden shadow-sm" style={{ borderColor: 'var(--border)' }}>
              <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-zinc-100 dark:from-zinc-800 to-transparent opacity-50 pointer-events-none" />
              <div>
                <p className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-2">Acceptance Probability</p>
                <div className="flex items-end gap-4">
                  <h3 className="text-5xl font-black">84%</h3>
                  <span className="text-sm font-medium text-emerald-500 mb-2">+12% vs average</span>
                </div>
              </div>
              
              <div className="space-y-3 mt-auto relative z-10">
                {['Academic Score', 'IELTS Match', 'SOP Quality'].map((label, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-xs font-medium mb-1 text-zinc-500">
                      <span>{label}</span>
                      <span>High</span>
                    </div>
                    <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-zinc-900 dark:bg-zinc-100 h-full rounded-full" style={{ width: `${85 - i * 10}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 
        ========================================
        TESTIMONIALS - Clean, authentic
        ========================================
      */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Trusted by students worldwide.</h2>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>Join thousands of students who secured their future independently.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Arjun Mehta", role: "MSc Computer Science, TU Munich", text: "I was quoted ₹1.5 Lakhs by an agency just for university shortlisting. UniPledge gave me a better, unbiased list for free in 5 minutes." },
            { name: "Sarah Khan", role: "Master's in Management, HEC Paris", text: "The SOP Generator is phenomenally good. It took my scattered thoughts and structured them into a narrative that got me accepted." },
            { name: "David Chen", role: "Engineering, Politecnico di Torino", text: "Navigating Italian regional scholarships (ISEE) is a nightmare. The platform's step-by-step guide made it trivial. Got 100% tuition waiver." }
          ].map((review, i) => (
            <div key={i} className="flex flex-col h-full">
              <p className="text-base leading-relaxed mb-6 flex-grow">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${review.name}`} alt={review.name} className="w-full h-full object-cover bg-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{review.name}</h4>
                  <p className="text-xs text-zinc-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 
        ========================================
        CTA - Ultra Premium Editorial Style
        ========================================
      */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 border border-amber-600/30 rounded-full flex items-center justify-center bg-amber-50 dark:bg-amber-900/10">
              <BookOpen className="w-6 h-6 text-amber-700 dark:text-amber-500" />
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-slate-900 dark:text-white mb-8 tracking-tight" style={{ fontWeight: 400 }}>
            An uncompromising standard in global admissions.
          </h2>
          
          <div className="w-24 h-[1px] bg-amber-600/30 mx-auto mb-10"></div>
          
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto font-serif italic" style={{ lineHeight: 1.8 }}>
            "We do not promise shortcuts. We promise clarity, transparency, and a deeply rigorous approach to securing your place at the world's most demanding institutions."
          </p>
          
          <div className="flex flex-col items-center justify-center gap-6">
            <Link to="/setup" className="px-10 py-4 bg-slate-900 dark:bg-white text-white dark:text-black hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors tracking-widest text-xs font-bold uppercase border border-transparent">
              Commence Your Application
            </Link>
            <div className="flex items-center gap-4 text-slate-500 text-sm">
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> No hidden fees</span>
              <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
              <span className="font-serif italic">Merit-driven</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
