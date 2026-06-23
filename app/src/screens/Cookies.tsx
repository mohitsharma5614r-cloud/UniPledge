import { Cookie, Settings, ShieldCheck } from 'lucide-react';

export default function Cookies() {
  return (
    <div className="min-h-screen pt-24 pb-24" style={{ backgroundColor: 'var(--canvas)' }}>
      <div className="max-w-4xl mx-auto px-4 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 border-b pb-8" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-orange-50 dark:bg-orange-900/30 flex items-center justify-center">
              <Cookie className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <h1 className="text-4xl font-display font-bold" style={{ color: 'var(--text-primary)' }}>Cookie Policy</h1>
          </div>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>

        {/* Content */}
        <div className="space-y-12 prose prose-lg max-w-none dark:prose-invert">
          
          <section>
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4" style={{ color: 'var(--text-primary)' }}>
              <Settings className="w-5 h-5 text-indigo-500" /> 1. What Are Cookies?
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently, as well as to provide reporting information and personalized experiences.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4" style={{ color: 'var(--text-primary)' }}>
              <ShieldCheck className="w-5 h-5 text-emerald-500" /> 2. How UniPledge Uses Cookies
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              We use cookies for several critical functions of our platform:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>Essential Cookies:</strong> Required to keep you logged in and ensure your sessions (like the AI Profile Evaluator or Visa Simulator) remain active.</li>
              <li><strong>Performance & Analytics:</strong> To understand how students interact with the site, helping us improve features like the Voice-to-SOP generator.</li>
              <li><strong>Affiliate Tracking:</strong> If you navigate to a partner lender (like Prodigy Finance) through our Interactive Loan Marketplace, a temporary cookie is used to attribute that referral to UniPledge.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>3. Your Choices Regarding Cookies</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              You have the right to decide whether to accept or reject cookies. You can exercise your cookie rights by setting your preferences in your web browser controls. 
              <br/><br/>
              <em>Please note:</em> If you choose to reject essential cookies, you may not be able to log in or use interactive AI tools like the Visa Mock Interview simulator.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>4. Third-Party Cookies</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              In some special cases, we also use cookies provided by trusted third parties. For example, we use analytics services (like Google Analytics) to help us understand how you use the site and ways we can improve your experience. We do NOT allow third-party educational agents to drop tracking cookies on your device.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
