import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ShieldCheck, Compass, Briefcase, Globe, FileCheck, Loader2 } from 'lucide-react';
import { useUnlock } from '@/context/UnlockContext';
import { useNavigate } from 'react-router-dom';

const freeFeatures = [
  'Limited University Index Access',
  'Basic Capital & Grant Data',
  'General Application Timelines',
];

const proFeatures = [
  'Unlimited Strategy Architect Usage',
  'Bespoke Executive Dossiers & SOPs',
  'Restricted Institutional Scholarship Access',
  'Direct 1-on-1 Alumni Advisory',
  'Confidential Visa Strategy Protocol',
  'Priority Private Banking Access',
  'Dedicated Case Manager',
];

export default function Monetization() {
  const { isUnlocked, unlockSecrets } = useUnlock();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    setLoading(true);
    try {
      const res = await loadRazorpayScript();
      if (!res) {
        alert('Razorpay SDK failed to load. Check your connection.');
        setLoading(false);
        return;
      }

      // Create Order on Backend
      const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: 4999 }),
      });
      
      const order = await orderRes.json();
      if (order.error) throw new Error(order.error);

      // Initialize Razorpay Checkout
      const options = {
        key: 'rzp_live_T7rmuwdwt0lDOF', // Safe to put public/live key_id here
        amount: order.amount,
        currency: order.currency,
        name: 'UniPledge',
        description: 'Private Client Retainer',
        order_id: order.id,
        handler: async function (response: any) {
          try {
            const verifyRes = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyData.status === 'ok') {
              unlockSecrets();
              navigate('/dashboard');
            } else {
              alert('Payment verification failed.');
            }
          } catch (err) {
            console.error('Verify error', err);
            alert('Error verifying payment.');
          }
        },
        prefill: {
          name: 'Executive Client',
          email: 'client@example.com',
          contact: '9999999999',
        },
        theme: {
          color: '#0f172a',
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on('payment.failed', function (response: any) {
        alert(`Payment Failed: ${response.error.description}`);
      });
      rzp.open();
    } catch (err) {
      console.error(err);
      alert('Error initiating payment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4 pb-24 bg-white dark:bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 text-[9px] font-serif uppercase tracking-[0.2em] mb-6">
            <ShieldCheck className="w-3.5 h-3.5" /> Confidential Retainer
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-slate-900 dark:text-white tracking-tight">
            Elevate to Private Client
          </h1>
          <p className="text-sm md:text-base font-serif italic text-zinc-500">
            For discerning applicants requiring an unfair advantage. Secure your position with our proprietary executive strategies.
          </p>
        </div>

        {/* Pricing Strategy */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Standard Access */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="p-8 md:p-12 border border-zinc-200 dark:border-zinc-800 bg-[#faf9f6] dark:bg-zinc-950 rounded-none relative">
            <div className="mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-8">
              <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Standard Access</h2>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="font-serif text-4xl font-bold text-slate-900 dark:text-white">Complimentary</span>
              </div>
              <p className="text-[10px] font-serif italic text-zinc-500 mt-2">Basic public-tier data access</p>
            </div>

            <ul className="space-y-4 mb-10">
              {freeFeatures.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-xs font-serif text-zinc-600 dark:text-zinc-400">
                  <Check className="w-4 h-4 text-zinc-400 shrink-0" strokeWidth={1.5} /> {f}
                </li>
              ))}
            </ul>

            <button disabled className="w-full py-4 border border-zinc-300 dark:border-zinc-700 text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-white hover:bg-white dark:hover:bg-zinc-900 transition-colors opacity-50 cursor-not-allowed">
              Current Tier
            </button>
          </motion.div>

          {/* Private Client (PRO) */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="p-8 md:p-12 border-2 border-[#d4c8b3] dark:border-amber-900/50 bg-white dark:bg-[#111] rounded-none relative shadow-2xl">
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-[#d4c8b3] dark:bg-amber-900/50 text-[#5c5443] dark:text-amber-500 text-[9px] font-bold uppercase tracking-widest">
              Executive Tier
            </div>
            
            <div className="mb-8 border-b border-zinc-100 dark:border-zinc-800 pb-8">
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#a0937d] dark:text-amber-600 mb-2">Private Client Retainer</h2>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="font-serif text-4xl font-bold text-slate-900 dark:text-white">₹4,999</span>
                <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">/ Project</span>
              </div>
              <p className="text-[10px] font-serif italic text-zinc-500 mt-2">Comprehensive end-to-end execution</p>
            </div>

            <ul className="space-y-4 mb-10">
              {proFeatures.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-xs font-serif font-bold text-slate-800 dark:text-zinc-200">
                  <ShieldCheck className="w-4 h-4 text-[#a0937d] dark:text-amber-600 shrink-0" strokeWidth={1.5} /> {f}
                </li>
              ))}
            </ul>

            <button 
              onClick={handlePayment} 
              disabled={loading || isUnlocked}
              className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-black text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-slate-800 dark:hover:bg-zinc-200 transition-colors shadow-lg disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : isUnlocked ? 'Retainer Active' : 'Initiate Retainer'}
            </button>
          </motion.div>
        </div>

        {/* Global Network Section */}
        <div className="mt-24 p-12 border-y border-zinc-200 dark:border-zinc-800 bg-[#faf9f6] dark:bg-zinc-900/50">
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white mb-3">Institutional Partnerships</h2>
            <p className="text-xs font-serif italic text-zinc-500 max-w-lg mx-auto">
              Our firm maintains direct, confidential channels with top-tier service providers to ensure seamless global transitions.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Briefcase, title: 'Legal & Immigration' },
              { icon: Globe, title: 'Private Banking' },
              { icon: Compass, title: 'Exclusive Housing' },
              { icon: FileCheck, title: 'Strategic Credentialing' },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="text-center p-6 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800">
                <item.icon className="w-6 h-6 mx-auto mb-4 text-[#a0937d] dark:text-amber-600" strokeWidth={1} />
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-white">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
