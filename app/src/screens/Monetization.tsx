import React, { useState } from 'react';
import { Check, ShieldCheck, Compass, Briefcase, Globe, FileCheck, Loader2 } from 'lucide-react';
import { useUnlock } from '@/context/UnlockContext';
import { Link, useNavigate } from 'react-router-dom';
import PageIntro from '@/components/PageIntro';

const freeFeatures = [
  'University explorer',
  'Scholarship and funding listings',
  'General application timelines',
];

const proFeatures = [
  'Unlimited AI Consultant access',
  'Personalized study plan and SOP drafts',
  'Expanded scholarship information',
  'One-on-one alumni guidance',
  'Visa preparation guidance',
  'Priority banking support',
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
    <div className="up-shell up-interior">
      <PageIntro scene="passes" label="UniPledge pricing" title="Choose your level of support." description="Start with the university explorer and scholarship listings, or get more guidance for your applications." tone="navy" />

      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <section className="up-panel up-lift flex flex-col p-6 sm:p-9" aria-labelledby="free-plan">
          <div className="mb-6 border-b border-[var(--up-rule)] pb-5">
            <h2 id="free-plan" className="up-label text-[var(--up-blue)]">Free access</h2>
            <p className="mt-2 font-display text-6xl leading-none">₹0</p>
            <p className="mt-3 text-sm text-[var(--up-graphite)]">For exploring your options and planning your first steps.</p>
          </div>
          <ul className="mb-7 space-y-3">
            {freeFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm"><Check size={18} className="shrink-0 text-[var(--up-blue)]" aria-hidden="true" />{feature}</li>
            ))}
          </ul>
          <Link to="/explore" className="up-button up-button-outline mt-auto w-full">Explore universities</Link>
        </section>

        <section className="up-panel up-lift up-featured flex flex-col !bg-[#e9eefb] p-6 sm:p-9" aria-labelledby="paid-plan">
          <div className="mb-6 border-b border-[#bdcbee] pb-5">
            <h2 id="paid-plan" className="up-label text-[var(--up-blue)]">Private client plan</h2>
            <p className="mt-2 flex flex-wrap items-baseline gap-2"><span className="font-display text-6xl leading-none">₹4,999</span><span className="text-sm text-[var(--up-graphite)]">per project</span></p>
            <p className="mt-3 text-sm text-[var(--up-graphite)]">For personalized application and visa preparation support.</p>
          </div>
          <ul className="mb-7 space-y-3">
            {proFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm"><ShieldCheck size={18} className="shrink-0 text-[var(--up-blue)]" aria-hidden="true" />{feature}</li>
            ))}
          </ul>
          <button type="button" onClick={handlePayment} disabled={loading || isUnlocked} className="up-button up-button-blue mt-auto w-full">
            {loading ? <><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Preparing checkout</> : isUnlocked ? 'Plan active' : 'Get the private client plan'}
          </button>
        </section>
      </div>

      <section className="mt-12" aria-labelledby="pricing-resources">
        <h2 id="pricing-resources" className="up-section-title mb-5">More planning resources</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            { icon: Briefcase, title: 'Visa guides', to: '/visa' },
            { icon: Globe, title: 'Education loans', to: '/loans' },
            { icon: Compass, title: 'Student housing', to: '/housing' },
            { icon: FileCheck, title: 'Application tracker', to: '/tracker' },
          ].map(({ icon: Icon, title, to }) => (
            <Link key={to} to={to} className="up-panel flex flex-col gap-3 p-4 hover:!border-[var(--up-blue)] sm:flex-row sm:items-center">
              <span className="up-icon-tile"><Icon size={20} aria-hidden="true" /></span>
              <span className="text-sm font-medium">{title}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
