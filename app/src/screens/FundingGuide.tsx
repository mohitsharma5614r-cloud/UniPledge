import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PiggyBank, BookOpen, Building2, Briefcase, ChevronRight, 
  Landmark, BadgePercent, Coins, AlertCircle, ArrowUpRight, CheckCircle2, ExternalLink 
} from 'lucide-react';
import { Link } from 'react-router-dom';

type FundingRoute = {
  id: string;
  title: string;
  subtitle: string;
  targetAudience: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  details: {
    overview: string;
    keyHacks: string[];
    warnings: string[];
    institutions: string[];
    timeline: string;
  };
};

const fundingRoutes: FundingRoute[] = [
  {
    id: 'italy',
    title: 'The Italian Route (Income-Based)',
    subtitle: 'Free Tuition + Free Meals + Cash Stipend',
    targetAudience: 'Best for: Students from farming, poor, or low-middle class backgrounds.',
    icon: <Landmark className="w-6 h-6" />,
    color: '#10b981',
    bgColor: 'rgba(16, 185, 129, 0.1)',
    details: {
      overview: 'Italian regional governments provide massive scholarships based PURELY on your family\'s financial situation. Your academic marks (CGPA) do not matter for these funds. If your family income is low, you get the money.',
      keyHacks: [
        'ISEE Parificato: This is the magical document. It calculates your family\'s economic situation. If you are from a developing country with a low currency value, your ISEE will almost always be in the lowest bracket.',
        'DSU (Toscana/Milan), EDISU (Piemonte), ER.GO (Emilia-Romagna) are the main regional bodies. Apply to the one in your university\'s region.',
        'Benefits: 100% Tuition Waiver, 1 Free Meal a day at the canteen, and up to €7,655 directly into your bank account every year.'
      ],
      warnings: [
        'You must pass a minimum number of credits (usually 20-30 ECTS) by August of your first year, otherwise they will ask you to return the money!',
        'The money often arrives in December/January, meaning you must survive the first 3-4 months on your own savings (approx €2000-€3000).'
      ],
      institutions: ['University of Padua', 'Politecnico di Milano', 'Sapienza University', 'University of Florence'],
      timeline: 'Start the ISEE Parificato process via a CAF (Tax Assistance Center) or online portal in July/August before arriving in Italy.'
    }
  },
  {
    id: 'usa',
    title: 'The American Hack (Merit-Based)',
    subtitle: 'Graduate Assistantships (TA/RA)',
    targetAudience: 'Best for: Academically strong students who cannot afford USA fees.',
    icon: <BookOpen className="w-6 h-6" />,
    color: '#3b82f6',
    bgColor: 'rgba(59, 130, 246, 0.1)',
    details: {
      overview: 'The USA is incredibly expensive, but it offers the best funding system in the world if you are smart. Graduate Assistantships (Teaching or Research) act as a job. In exchange for 20 hours of work per week, the university waives your entire tuition and pays you a salary to live.',
      keyHacks: [
        'Avoid Professional Master\'s (e.g., MEng, MCS). These are "cash cows" and legally prohibit you from getting assistantships. Always apply for Thesis-based Master\'s (M.S.).',
        'Cold Emailing: Don\'t wait for admission. Find professors at your target university whose research matches yours and email them months in advance.',
        'TOEFL Speaking Hack: Many universities (like UCLA, UCSD) will automatically disqualify you from Teaching Assistantships if your TOEFL speaking score is below 24 or 26. Master your spoken English.'
      ],
      warnings: [
        'Assistantships are not guaranteed for Master\'s students (unlike PhDs). You often have to hustle and interview for them after arriving on campus.',
        'You are legally restricted to 20 hours of work per week. If you lose the assistantship, you are suddenly liable for $50k+ in tuition.'
      ],
      institutions: ['Georgia Tech', 'Purdue University', 'UT Austin', 'UIUC'],
      timeline: 'Begin emailing professors in October/November for Fall admission of the next year.'
    }
  },
  {
    id: 'loans',
    title: 'The Middle-Class Route (Loans)',
    subtitle: 'No-Collateral International Loans',
    targetAudience: 'Best for: Middle-class students without property to pledge.',
    icon: <BadgePercent className="w-6 h-6" />,
    color: '#f59e0b',
    bgColor: 'rgba(245, 158, 11, 0.1)',
    details: {
      overview: 'Traditional banks demand property (collateral) or a rich co-signer to give an education loan. International lenders like Prodigy Finance or MPOWER Financing do not. They lend money based purely on your future earning potential after graduation.',
      keyHacks: [
        'No Collateral, No Co-Signer: If you get admitted to a top-tier university (e.g., CMU, Columbia), they know you will get a high-paying job. They fund you based on the university\'s prestige.',
        'They cover 100% of Tuition AND Living expenses. They send the tuition directly to the university.',
        'Visa Approved: US Visa Officers highly respect Prodigy/MPOWER sanction letters because they are strict international financial institutions.'
      ],
      warnings: [
        'Brutal Interest Rates: The interest rates are very high (often 12-15% APR). This is a high-risk, high-reward path. You MUST secure a high-paying job in dollars/euros to pay it off easily.',
        'They only fund highly ranked universities and specific STEM/Business programs. If you go to a low-tier university, they will reject you.'
      ],
      institutions: ['Prodigy Finance', 'MPOWER Financing', 'Leap Finance'],
      timeline: 'Apply immediately after receiving your university admission letter. Approval usually takes 2-4 weeks.'
    }
  },
  {
    id: 'germany',
    title: 'The German Route (Blocked Account)',
    subtitle: 'Zero Tuition, but High Upfront Proof',
    targetAudience: 'Best for: Students wanting free education but who can secure an initial loan.',
    icon: <Building2 className="w-6 h-6" />,
    color: '#8b5cf6',
    bgColor: 'rgba(139, 92, 246, 0.1)',
    details: {
      overview: 'Public universities in Germany charge €0 tuition. However, the German government requires you to deposit €11,904 into a "Blocked Account" before giving you a visa. This proves you can survive for 1 year.',
      keyHacks: [
        'The Blocked Account Loan: If your parents don\'t have €11,904, you can take a small, unsecured education loan from a local bank or NBFC (like Credila, Auxilo, Avanse) just to fund the Blocked Account.',
        'You get this money back! The bank releases ~€992 to you every month in Germany. You use this to pay your rent and buy food.',
        'Deutschlandstipendium: A €300/month merit scholarship available at almost all German universities. Apply for this immediately upon enrollment.'
      ],
      warnings: [
        'Baden-Württemberg Trap: Universities in this specific state (Stuttgart, KIT, Heidelberg, Freiburg) charge €1,500/semester to non-EU students. Avoid them if you want truly €0 tuition.',
        'Public health insurance (€120/month) is mandatory and will be deducted from your €992 monthly allowance.'
      ],
      institutions: ['TU Munich', 'RWTH Aachen', 'TU Berlin', 'TU Dresden'],
      timeline: 'Apply for the local loan 3 months before departure. Open a Blocked Account via Expatrio, Coracle, or Fintiba.'
    }
  },
  {
    id: 'survival',
    title: 'The Survival Guide',
    subtitle: 'Working Odd-Jobs On-Campus',
    targetAudience: 'Best for: Everyone needing to cover daily living expenses.',
    icon: <Briefcase className="w-6 h-6" />,
    color: '#ec4899',
    bgColor: 'rgba(236, 72, 153, 0.1)',
    details: {
      overview: 'If you have zero scholarships and took a loan, you must minimize your living costs. Almost all student visas (F-1, Tier 4, Schengen) allow you to work 20 hours per week part-time.',
      keyHacks: [
        'On-Campus Jobs: Working at the university library, cafeteria, or IT helpdesk is the safest and best route. In the US, F-1 students can ONLY work on-campus for the first year.',
        'Cash-in-Hand Jobs (Warning): Many students work illegally off-campus in restaurants for cash. This is highly risky. If caught, you will be deported and banned from the country.',
        'Tutoring / Freelancing: If you have strong coding or design skills, freelance online or tutor undergraduates. It pays much better than working in a cafeteria.'
      ],
      warnings: [
        'Do not let part-time work ruin your GPA. A bad GPA means no internships. No internships means no full-time job. No full-time job means you get deported after graduation and default on your loan.',
        'Part-time minimum wage (e.g., $15/hour) will cover your rent and groceries, but it will NEVER be enough to pay $50k university tuition.'
      ],
      institutions: ['University Libraries', 'Dining Halls', 'Student Unions'],
      timeline: 'Start applying for on-campus jobs on the university portal the moment you get your student email ID, even before flying.'
    }
  }
];

export default function FundingGuide() {
  const [activeRoute, setActiveRoute] = useState<string>(fundingRoutes[0].id);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
          Funding & Financial Aid <span style={{ color: 'var(--primary-color)' }}>Secrets</span>
        </h1>
        <p className="text-lg lg:text-xl max-w-3xl" style={{ color: 'var(--text-secondary)' }}>
          Studying abroad is NOT just for the rich. Whether you are from a farming background, a middle-class family, or simply cannot afford massive tuition fees, there is a legal, proven route for you. 
          <br/><br/>
          Select a funding path below to uncover consultant-level secrets.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left Sidebar: Route Selector */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          {fundingRoutes.map((route) => (
            <button
              key={route.id}
              onClick={() => setActiveRoute(route.id)}
              className="flex items-start gap-4 p-4 rounded-xl text-left transition-all border"
              style={{
                backgroundColor: activeRoute === route.id ? route.bgColor : 'var(--surface)',
                borderColor: activeRoute === route.id ? route.color : 'var(--border)',
                transform: activeRoute === route.id ? 'scale(1.02)' : 'scale(1)'
              }}
            >
              <div 
                className="p-3 rounded-lg mt-1"
                style={{ backgroundColor: activeRoute === route.id ? route.color : 'var(--surface-secondary)', color: activeRoute === route.id ? '#fff' : 'var(--text-secondary)' }}
              >
                {route.icon}
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1" style={{ color: 'var(--text-primary)' }}>{route.title}</h3>
                <p className="text-sm font-medium" style={{ color: activeRoute === route.id ? route.color : 'var(--text-secondary)' }}>
                  {route.subtitle}
                </p>
              </div>
            </button>
          ))}

          <div className="mt-6 p-5 rounded-xl border border-dashed" style={{ backgroundColor: 'var(--surface-secondary)', borderColor: 'var(--border)' }}>
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              <h4 className="font-bold" style={{ color: 'var(--text-primary)' }}>Consultant's Warning</h4>
            </div>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Never pay an agent to find you a scholarship. All applications for regional funds, university waivers, and international loans are completely free and done online.
            </p>
          </div>
        </div>

        {/* Right Content Area: Detailed Route Information */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {fundingRoutes.map((route) => route.id === activeRoute && (
              <motion.div
                key={route.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl p-6 lg:p-8 border shadow-sm"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <div className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-4" style={{ backgroundColor: route.bgColor, color: route.color }}>
                  {route.targetAudience}
                </div>
                
                <h2 className="text-2xl lg:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                  {route.title}
                </h2>

                <div className="prose prose-lg max-w-none mb-8">
                  <p style={{ color: 'var(--text-secondary)' }}>{route.details.overview}</p>
                </div>

                <div className="grid gap-6">
                  {/* Key Hacks */}
                  <div className="p-5 rounded-xl" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                    <h4 className="flex items-center gap-2 font-bold text-lg mb-4" style={{ color: 'var(--text-primary)' }}>
                      <CheckCircle2 className="w-5 h-5" style={{ color: route.color }} />
                      The Secret Hacks
                    </h4>
                    <ul className="space-y-3">
                      {route.details.keyHacks.map((hack, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm lg:text-base" style={{ color: 'var(--text-secondary)' }}>
                          <ChevronRight className="w-5 h-5 shrink-0 mt-0.5" style={{ color: route.color }} />
                          <span>{hack}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Warnings */}
                  <div className="p-5 rounded-xl" style={{ backgroundColor: 'rgba(239, 68, 68, 0.05)', borderLeft: '4px solid #ef4444' }}>
                    <h4 className="flex items-center gap-2 font-bold text-lg mb-4 text-red-600 dark:text-red-400">
                      <AlertCircle className="w-5 h-5" />
                      Brutal Reality Check
                    </h4>
                    <ul className="space-y-3">
                      {route.details.warnings.map((warning, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm lg:text-base text-red-800 dark:text-red-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0 mt-2" />
                          <span>{warning}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer Meta */}
                  <div className="grid sm:grid-cols-2 gap-4 mt-4">
                    <div className="p-4 rounded-lg border" style={{ borderColor: 'var(--border)' }}>
                      <span className="text-xs font-bold uppercase tracking-wider mb-1 block" style={{ color: 'var(--text-secondary)' }}>
                        Top Providers/Universities
                      </span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {route.details.institutions.map((inst, idx) => (
                          <span key={idx} className="px-2 py-1 text-xs font-medium rounded-md" style={{ backgroundColor: 'var(--canvas)', color: 'var(--text-primary)', border: '1px solid var(--border)' }}>
                            {inst}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="p-4 rounded-lg border" style={{ borderColor: 'var(--border)' }}>
                      <span className="text-xs font-bold uppercase tracking-wider mb-1 block" style={{ color: 'var(--text-secondary)' }}>
                        Critical Timeline
                      </span>
                      <p className="text-sm font-medium mt-2" style={{ color: 'var(--text-primary)' }}>
                        {route.details.timeline}
                      </p>
                    </div>
                  </div>

                  {/* Loan Marketplace CTA */}
                  {route.id === 'loans' && (
                    <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
                      <div>
                        <h3 className="text-xl font-bold font-display mb-1">Interactive Loan Marketplace</h3>
                        <p className="text-white/80 text-sm">Compare Prodigy, MPOWER, and Indian banks. Calculate your EMI instantly.</p>
                      </div>
                      <Link to="/loans" className="whitespace-nowrap px-6 py-3 rounded-xl bg-white text-orange-600 font-bold hover:scale-105 transition-transform flex items-center gap-2 shadow-xl">
                        Open Marketplace <ExternalLink className="w-4 h-4" />
                      </Link>
                    </div>
                  )}

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
