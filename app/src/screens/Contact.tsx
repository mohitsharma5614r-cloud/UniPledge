import { useState } from 'react';
import { Mail, MapPin, MessageSquare, Send, Phone, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen pt-24 pb-24" style={{ backgroundColor: 'var(--canvas)' }}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-600">Touch</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Have a question about a university? Facing an issue with the AI SOP Generator? Our team is here to help you navigate your study abroad journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="p-8 rounded-3xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
              <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg" style={{ color: 'var(--text-primary)' }}>Email Us</h3>
                    <p className="text-sm mt-1 mb-2" style={{ color: 'var(--text-secondary)' }}>For general inquiries and support.</p>
                    <a href="mailto:support@unipledge.ai" className="font-bold hover:underline" style={{ color: 'var(--primary-color)' }}>support@unipledge.ai</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg" style={{ color: 'var(--text-primary)' }}>Partnerships</h3>
                    <p className="text-sm mt-1 mb-2" style={{ color: 'var(--text-secondary)' }}>For universities and financial institutions.</p>
                    <a href="mailto:partners@unipledge.ai" className="font-bold hover:underline" style={{ color: 'var(--primary-color)' }}>partners@unipledge.ai</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg" style={{ color: 'var(--text-primary)' }}>Headquarters</h3>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                      Microsoft Startups Hub<br />
                      Bengaluru, Karnataka, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Warning Card */}
            <div className="p-6 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30">
              <h4 className="font-bold text-amber-800 dark:text-amber-500 mb-2">Important Notice</h4>
              <p className="text-sm text-amber-900/80 dark:text-amber-300/80">
                UniPledge is a technology platform. We do <strong>not</strong> operate offline branches, and we will <strong>never</strong> ask you to transfer money to personal bank accounts for university admissions.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-8 rounded-3xl border shadow-lg relative overflow-hidden" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
            
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--surface)] z-10 text-center p-8">
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                </div>
                <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Message Sent!</h3>
                <p style={{ color: 'var(--text-secondary)' }}>We've received your query and will get back to you within 24 hours.</p>
              </motion.div>
            ) : null}

            <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Send a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>First Name</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl border bg-transparent focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition-all" style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }} placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Last Name</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl border bg-transparent focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition-all" style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }} placeholder="Doe" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Email Address</label>
                <input required type="email" className="w-full px-4 py-3 rounded-xl border bg-transparent focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition-all" style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }} placeholder="john@example.com" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Topic</label>
                <select required className="w-full px-4 py-3 rounded-xl border bg-transparent focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition-all" style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}>
                  <option value="support" className="bg-[var(--surface)]">Technical Support</option>
                  <option value="visa" className="bg-[var(--surface)]">Visa Simulator Feedback</option>
                  <option value="loan" className="bg-[var(--surface)]">Loan Marketplace Inquiry</option>
                  <option value="partnership" className="bg-[var(--surface)]">Partnership / Affiliate</option>
                  <option value="other" className="bg-[var(--surface)]">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Message</label>
                <textarea required rows={4} className="w-full px-4 py-3 rounded-xl border bg-transparent focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition-all resize-none" style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }} placeholder="How can we help you?"></textarea>
              </div>

              <button type="submit" className="w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform shadow-lg" style={{ backgroundColor: 'var(--cta)' }}>
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
