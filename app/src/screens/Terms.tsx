import PageIntro from '@/components/PageIntro';
import { AlertCircle, FileText, CheckCircle2 } from 'lucide-react';

export default function Terms() {
  return (
    <div className="up-shell up-interior">
      <div className="mx-auto max-w-4xl">
        <PageIntro scene="agreement" label="UniPledge policies" title="Terms of Service" description={<>Last updated {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</>} />

        <div className="up-panel up-readable space-y-6 p-5 sm:p-8">
          <section>
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4" style={{ color: 'var(--text-primary)' }}>
              <FileText className="w-5 h-5 text-blue-500" /> 1. Acceptance of Terms
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              By accessing and using UniPledge, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by these terms, please do not use our platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4" style={{ color: 'var(--text-primary)' }}>
              <AlertCircle className="w-5 h-5 text-red-500" /> 2. AI Disclaimer & No Admissions Guarantee
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              UniPledge utilizes artificial intelligence (AI) to generate university shortlists, Statement of Purpose (SOP) drafts, and simulate visa interviews. 
              <strong> You acknowledge that:</strong>
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4" style={{ color: 'var(--text-secondary)' }}>
              <li>AI-generated content is provided for informational and drafting purposes only. You must review, verify, and edit all AI-generated documents before submitting them to universities or embassies.</li>
              <li>UniPledge does <strong>NOT guarantee</strong> admission to any university, college, or institution.</li>
              <li>UniPledge does <strong>NOT guarantee</strong> the approval of any visa application. The final decision rests entirely with the respective embassy or consulate.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4" style={{ color: 'var(--text-primary)' }}>
              <CheckCircle2 className="w-5 h-5 text-emerald-500" /> 3. Affiliate & Financial Disclosure
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Our platform features an Interactive Loan Marketplace. UniPledge may receive compensation, affiliate commissions, or referral fees from financial partners (e.g., Prodigy Finance, MPOWER Financing) if you choose to apply for and secure a loan through our platform. 
              <br/><br/>
              This compensation does not influence the interest rates offered to you. We strive to present unbiased, transparent comparisons, but you are responsible for reading the final terms provided by the lender.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>4. User Conduct</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              You agree not to use the platform to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4" style={{ color: 'var(--text-secondary)' }}>
              <li>Generate fraudulent documents, falsify financial records, or submit fake transcripts.</li>
              <li>Reverse engineer, scrape, or attempt to extract the source code or AI prompts underlying the platform.</li>
              <li>Share your account credentials with third-party educational agents or consultants.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>5. Limitation of Liability</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              In no event shall UniPledge, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
