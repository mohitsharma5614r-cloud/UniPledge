import { ShieldCheck, Lock, Eye, Database } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="min-h-screen pt-24 pb-24" style={{ backgroundColor: 'var(--canvas)' }}>
      <div className="max-w-4xl mx-auto px-4 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 border-b pb-8" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-4xl font-display font-bold" style={{ color: 'var(--text-primary)' }}>Privacy Policy</h1>
          </div>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>

        {/* Content */}
        <div className="space-y-12 prose prose-lg max-w-none dark:prose-invert">
          
          <section>
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4" style={{ color: 'var(--text-primary)' }}>
              <Eye className="w-5 h-5 text-indigo-500" /> 1. Information We Collect
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              When you use UniPledge, we collect information that you provide directly to us, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>Account Information:</strong> Name, email address, and password.</li>
              <li><strong>Academic Profile:</strong> GPA, test scores (GRE/TOEFL/IELTS), and target degree.</li>
              <li><strong>Financial Data:</strong> Estimated budget for university shortlisting (we do NOT store bank account or credit card numbers).</li>
              <li><strong>Voice & Text Data:</strong> Audio recordings and text provided during the Voice-to-SOP generation and AI Visa Simulator.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4" style={{ color: 'var(--text-primary)' }}>
              <Database className="w-5 h-5 text-emerald-500" /> 2. How We Use Your Information
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              We use the information we collect to provide, maintain, and improve our services. Specifically, we use your data to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4" style={{ color: 'var(--text-secondary)' }}>
              <li>Generate accurate, personalized university shortlists.</li>
              <li>Process audio via secure third-party AI APIs to generate your Statement of Purpose (SOP).</li>
              <li>Simulate visa interviews and provide actionable feedback.</li>
              <li>Connect you with educational loan providers (only when you explicitly click on an affiliate link in the Loan Marketplace).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4" style={{ color: 'var(--text-primary)' }}>
              <Lock className="w-5 h-5 text-amber-500" /> 3. Data Security & AI Processing
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              We take the security of your data seriously. We use industry-standard encryption to protect your personal information. 
              <br/><br/>
              <strong>Regarding AI Processing:</strong> Your audio recordings and profile data are processed by our AI models to generate documents and feedback. We do NOT use your personal data to train public AI models. Your SOPs and essays remain your intellectual property.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>4. Third-Party Sharing</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              We do not sell your personal data to educational agents or consultants. The only time your data is shared with third parties is:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4" style={{ color: 'var(--text-secondary)' }}>
              <li>With secure AI API providers (like OpenAI or Anthropic) strictly for processing your SOP/Visa queries.</li>
              <li>With loan providers (like Prodigy Finance or MPOWER) ONLY if you choose to redirect to their portals to apply for a loan.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>5. Your Rights</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              You have the right to access, update, or delete your personal information at any time. You can request a complete deletion of your account and all associated SOPs/documents by contacting us at <strong>privacy@unipledge.ai</strong>.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
