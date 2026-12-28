import { useState, type CSSProperties } from 'react';
import { Landmark, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { useUnlock } from '@/context/UnlockContext';
import { Link } from 'react-router-dom';
import PageIntro from '@/components/PageIntro';

const lenders = [
  {
    id: 'prodigy',
    name: 'Prodigy Finance',
    type: 'International Capital',
    maxAmount: '$100,000',
    interestRate: 'from 11.00% APR',
    collateral: 'No Collateral Required',
    features: ['150+ Countries Supported', 'No Co-signer Required', 'Grace Period: 6 Months'],
  },
  {
    id: 'mpower',
    name: 'MPOWER Financing',
    type: 'US/Canada Direct',
    maxAmount: '$100,000',
    interestRate: 'from 10.50% APR',
    collateral: 'No Collateral Required',
    features: ['Visa Support Letters', 'Interest-only during school', 'Build US Credit History'],
  },
  {
    id: 'hdfc',
    name: 'HDFC Credila',
    type: 'Domestic Financial Institution',
    maxAmount: 'Unlimited',
    interestRate: 'from 10.25% p.a.',
    collateral: 'Collateral & Co-signer Needed',
    features: ['Doorstep Service', 'Tax Benefits under Sec 80E', 'Pre-visa Disbursal'],
  }
];

/** Digits roll to the new amount instead of jumping. */
function Rolling({ value }: { value: number }) {
  return (
    <span className="up-rolling">
      <span className="sr-only">{value.toLocaleString('en-IN')}</span>
      {[...value.toLocaleString('en-IN')].map((char, i, all) => {
        const place = all.length - i; // Keyed from the right, so units stay units.
        return /\d/.test(char)
          ? <span key={place} aria-hidden="true" className="up-digit"><i style={{ transform: `translateY(${-Number(char) * 10}%)` }}>{Array.from({ length: 10 }, (_, n) => <b key={n}>{n}</b>)}</i></span>
          : <span key={place} aria-hidden="true">{char}</span>;
      })}
    </span>
  );
}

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

  const calculatorFields = [
    { id: 'loan-amount', label: 'Loan amount', min: 500000, max: 15000000, step: 500000, value: amount, setValue: setAmount, display: `₹${(amount / 100000).toFixed(1)}L` },
    { id: 'loan-duration', label: 'Repayment term', min: 1, max: 20, step: 1, value: tenure, setValue: setTenure, display: `${tenure} years` },
    { id: 'loan-rate', label: 'Annual interest', min: 7, max: 15, step: 0.1, value: rate, setValue: setRate, display: `${rate}%` },
  ];

  return (
    <div className="up-shell up-interior">
      <PageIntro level={Math.min(1, amount / 15000000)} scene="coins" label="Education loans" title="Plan how to pay for your degree." description="Compare education lenders and estimate what monthly repayments could look like." tone="navy" />
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <section aria-labelledby="lenders-title" className="space-y-4">
          <h2 id="lenders-title" className="up-section-title">Education lenders</h2>
          {isUnlocked ? lenders.map((lender) => (
            <article key={lender.id} className="up-panel p-5 sm:p-7">
              <div className="flex items-start gap-3">
                <span className="up-icon-tile"><Landmark size={21} aria-hidden="true" /></span>
                <div className="min-w-0">
                  <h3 className="font-display text-3xl leading-none">{lender.name}</h3>
                  <p className="mt-1 text-sm text-[var(--up-graphite)]">{lender.type}</p>
                </div>
              </div>
              <dl className="my-4 grid gap-3 border-y border-[var(--up-rule)] py-4 sm:grid-cols-3">
                {[['Loan limit', lender.maxAmount], ['Interest rate', lender.interestRate], ['Collateral', lender.collateral]].map(([label, value]) => (
                  <div key={label}>
                    <dt className="up-label text-[var(--up-graphite)]">{label}</dt>
                    <dd className="mt-1 text-sm font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="flex flex-wrap gap-2">
                {lender.features.map((feature) => (
                  <li key={feature} className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-secondary)] px-2.5 py-1 text-xs">
                    <CheckCircle2 size={13} className="shrink-0 text-[var(--up-blue)]" aria-hidden="true" />{feature}
                  </li>
                ))}
              </ul>
            </article>
          )) : (
            <div className="up-panel p-6 sm:p-9">
              <span className="up-icon-tile mb-4"><Landmark size={23} aria-hidden="true" /></span>
              <h3 className="up-section-title">Lender comparison</h3>
              <p className="mb-4 mt-2 max-w-md text-sm leading-relaxed text-[var(--up-graphite)]">View loan limits, rates and collateral details with the private client plan.</p>
              <Link to="/pricing" className="up-button up-button-blue">View plans <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          )}
          <Link to="/scholarships" className="up-panel flex flex-wrap items-center justify-between gap-3 p-5">
            <span><span className="block font-display text-2xl">Explore scholarships</span><span className="text-sm text-[var(--up-graphite)]">Check grants and awards before choosing a loan.</span></span>
            <ArrowUpRight className="text-[var(--up-blue)]" size={18} aria-hidden="true" />
          </Link>
        </section>

        <section aria-labelledby="calculator-title" className="rounded-[22px] bg-[#0a1640] p-5 text-white sm:p-7">
          <p className="up-label mb-2 text-[#d3ddff]">Repayment calculator</p>
          <h2 id="calculator-title" className="up-section-title">Estimate your monthly payment</h2>
          <div className="my-6 space-y-5">
            {calculatorFields.map(({ id, label, min, max, step, value, setValue, display }) => (
              <div key={id}>
                <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <label htmlFor={id} className="text-[#e4edff]">{label}</label>
                  <output htmlFor={id} className="font-mono text-xs">{display}</output>
                </div>
                <input id={id} type="range" min={min} max={max} step={step} value={value}
                  onChange={(event) => setValue(Number(event.target.value))} className="h-6 w-full cursor-pointer accent-[#bacbff] focus-visible:outline-white up-range" style={{ '--fill': `${((value - min) / (max - min)) * 100}%` } as CSSProperties} />
              </div>
            ))}
          </div>
          <div className="border-t border-white/25 pt-4">
            <p className="up-label text-[#e4edff]">Estimated monthly payment</p>
            <p className="mt-2 font-display text-5xl leading-none" aria-live="polite">₹<Rolling value={Math.round(emi)} /></p>
            <div className="up-split" role="img" aria-label={`Interest is ${Math.round((totalInterest / totalPayment) * 100)}% of everything you repay`}><i style={{ flexGrow: amount }} /><i style={{ flexGrow: totalInterest }} /></div>
            <p className="text-xs text-[#e4edff]"><b className="font-semibold text-[#ff9a6c]">{Math.round((totalInterest / totalPayment) * 100)}%</b> of what you repay is interest</p>
            <dl className="mt-4 grid gap-2 text-sm">
              {[['Principal', amount], ['Estimated interest', totalInterest], ['Estimated total', totalPayment]].map(([label, value]) => (
                <div key={label} className="flex flex-wrap justify-between gap-x-3 gap-y-1">
                  <dt className="text-[#e4edff]">{label}</dt><dd className="font-mono text-xs">₹{Math.round(Number(value)).toLocaleString('en-IN')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>
    </div>
  );
}
