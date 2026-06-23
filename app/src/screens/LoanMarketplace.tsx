import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Landmark, CheckCircle2, DollarSign, ExternalLink, Calculator, TrendingUp, Compass, ArrowRight } from 'lucide-react';
import { useUnlock } from '@/context/UnlockContext';
import { Link } from 'react-router-dom';

const lenders = [
  {
    id: 'prodigy',
    name: 'Prodigy Finance',
    type: 'International Capital',
    logo: 'https://images.unsplash.com/photo-1501167733671-8c8f855d04cc?auto=format&fit=crop&q=80&w=200&h=200',
    maxAmount: '$100,000',
    interestRate: 'from 11.00% APR',
    collateral: 'No Collateral Required',
    features: ['150+ Countries Supported', 'No Co-signer Required', 'Grace Period: 6 Months'],
    tag: 'Global Access',
  },
  {
    id: 'mpower',
    name: 'MPOWER Financing',
    type: 'US/Canada Direct',
    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=200&h=200',
    maxAmount: '$100,000',
    interestRate: 'from 10.50% APR',
    collateral: 'No Collateral Required',
    features: ['Visa Support Letters', 'Interest-only during school', 'Build US Credit History'],
    tag: 'North America Strategy',
  },
  {
    id: 'hdfc',
    name: 'HDFC Credila',
    type: 'Domestic Financial Institution',
    logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=200&h=200',
    maxAmount: 'Unlimited',
    interestRate: 'from 10.25% p.a.',
    collateral: 'Collateral & Co-signer Needed',
    features: ['Doorstep Service', 'Tax Benefits under Sec 80E', 'Pre-visa Disbursal'],
    tag: 'Domestic Leverage',
  }
];

export default function LoanMarketplace() {
  const { isUnlocked } = useUnlock();
  
  // Calculator State
  const [amount, setAmount] = useState(4000000); // 40 Lakhs INR
  const [tenure, setTenure] = useState(10); // Years
  const [rate, setRate] = useState(10.5); // %

  // Calculation
  const monthlyRate = rate / 12 / 100;
  const numPayments = tenure * 12;
  const emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
  const totalPayment = emi * numPayments;
  const totalInterest = totalPayment - amount;

  return (
    <div className="min-h-screen pt-24 px-4 pb-24 bg-white dark:bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white dark:bg-black text-zinc-600 dark:text-zinc-400 text-[9px] font-serif uppercase tracking-[0.2em] mb-6 border border-zinc-200 dark:border-zinc-800">
            <Compass className="w-3.5 h-3.5" /> Capital Advisory
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-slate-900 dark:text-white tracking-tight">
            Private Wealth & Education Finance
          </h1>
          <p className="text-sm md:text-base font-serif italic text-zinc-500">
            Exclusive access to institutional capital, tailored for your global academic strategy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Lenders List */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-[11px] font-serif font-bold uppercase tracking-[0.2em] text-slate-900 dark:text-white mb-6 border-b border-zinc-200 dark:border-zinc-800 pb-3">Institutional Partners</h2>
            
            {!isUnlocked ? (
              <div className="p-12 text-center rounded-none border border-amber-600/30 bg-[#faf9f6] dark:bg-zinc-950 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-32 bg-amber-500/10 blur-[100px] pointer-events-none" />
                <Landmark className="w-12 h-12 mx-auto mb-4 text-amber-600" strokeWidth={1} />
                <h3 className="text-2xl font-serif font-bold mb-2 text-slate-900 dark:text-white">Confidential Advisory Access</h3>
                <p className="text-zinc-500 font-serif italic mb-6 max-w-sm mx-auto">
                  To view exact capital partners and initiate strategic funding procedures, please elevate your account status.
                </p>
                <Link to="/pricing" className="inline-flex items-center gap-3 px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-black font-serif font-bold text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-colors">
                  Unlock Capital Network <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              lenders.map((lender) => (
                <motion.div key={lender.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} 
                  className="flex flex-col md:flex-row gap-6 p-6 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:border-slate-400 dark:hover:border-slate-600 transition-colors group">
                  
                  <div className="w-16 h-16 shrink-0 border border-zinc-200 dark:border-zinc-800 bg-[#faf9f6] dark:bg-zinc-900 p-2 overflow-hidden">
                    <img src={lender.logo} alt={lender.name} className="w-full h-full object-cover grayscale opacity-80" />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-xl font-serif font-bold text-slate-900 dark:text-white">{lender.name}</h3>
                          <span className="px-2 py-0.5 border border-amber-600 text-[9px] font-bold uppercase tracking-widest text-amber-700 dark:text-amber-500 bg-amber-50 dark:bg-amber-900/10">
                            {lender.tag}
                          </span>
                        </div>
                        <p className="text-xs font-serif italic text-zinc-500">{lender.type}</p>
                      </div>
                      <button className="flex items-center justify-center gap-2 px-6 py-2 border border-slate-900 dark:border-white text-slate-900 dark:text-white font-serif font-bold text-[10px] uppercase tracking-widest hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors shrink-0">
                        Initiate Application
                      </button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-5 pt-4 border-t border-zinc-100 dark:border-zinc-900">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Capital Limit</p>
                        <p className="font-serif font-bold text-sm text-slate-900 dark:text-white">{lender.maxAmount}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Base Rate</p>
                        <p className="font-serif font-bold text-sm text-slate-900 dark:text-white">{lender.interestRate}</p>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Security</p>
                        <p className="font-serif font-bold text-sm text-slate-900 dark:text-white truncate">{lender.collateral}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {lender.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-1.5 px-2.5 py-1 bg-[#faf9f6] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[10px] font-serif text-zinc-600 dark:text-zinc-400">
                          <CheckCircle2 className="w-3 h-3 text-slate-400" /> {f}
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              ))
            )}
          </div>

          {/* Calculator Sidebar */}
          <div className="space-y-6">
            <h2 className="text-[11px] font-serif font-bold uppercase tracking-[0.2em] text-slate-900 dark:text-white mb-6 border-b border-zinc-200 dark:border-zinc-800 pb-3">Financial Modeling</h2>
            
            <div className="p-6 md:p-8 bg-slate-900 border border-slate-800 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-24 bg-slate-800 blur-[80px] pointer-events-none opacity-50" />
              
              <div className="relative z-10 space-y-8">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Principal Required (INR)</label>
                    <span className="font-serif font-bold text-sm">₹{(amount/100000).toFixed(1)}L</span>
                  </div>
                  <input type="range" min="500000" max="15000000" step="500000" value={amount} onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full h-0.5 bg-slate-800 appearance-none cursor-pointer accent-amber-500" />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Duration (Years)</label>
                    <span className="font-serif font-bold text-sm">{tenure} Yrs</span>
                  </div>
                  <input type="range" min="1" max="20" step="1" value={tenure} onChange={(e) => setTenure(Number(e.target.value))}
                    className="w-full h-0.5 bg-slate-800 appearance-none cursor-pointer accent-amber-500" />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Projected Interest (%)</label>
                    <span className="font-serif font-bold text-sm">{rate}%</span>
                  </div>
                  <input type="range" min="7" max="15" step="0.1" value={rate} onChange={(e) => setRate(Number(e.target.value))}
                    className="w-full h-0.5 bg-slate-800 appearance-none cursor-pointer accent-amber-500" />
                </div>

                <div className="pt-6 border-t border-slate-700/50">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Estimated Monthly Installment</p>
                  <p className="font-serif text-4xl font-bold text-amber-500 mb-6">
                    ₹{Math.round(emi).toLocaleString('en-IN')}
                  </p>
                  
                  <div className="space-y-3 pt-4 border-t border-slate-700/50">
                    <div className="flex justify-between text-xs font-serif">
                      <span className="text-slate-400">Total Principal</span>
                      <span>₹{amount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-xs font-serif">
                      <span className="text-slate-400">Total Interest</span>
                      <span>₹{Math.round(totalInterest).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-sm font-serif font-bold mt-2 pt-2 border-t border-slate-700/50">
                      <span className="text-slate-300">Total Capital Cost</span>
                      <span>₹{Math.round(totalPayment).toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <div className="p-6 border border-zinc-200 dark:border-zinc-800 bg-[#faf9f6] dark:bg-zinc-950">
              <div className="flex gap-4">
                <div className="w-10 h-10 shrink-0 border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-black flex items-center justify-center">
                  <ExternalLink className="w-4 h-4 text-zinc-500" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-slate-900 dark:text-white mb-1">Scholarship Advisory</h4>
                  <p className="text-xs font-serif italic text-zinc-500 mb-3">Maximize grants before seeking capital leverage.</p>
                  <Link to="/scholarships" className="text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-white hover:text-amber-600 transition-colors">Explore Grants →</Link>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
