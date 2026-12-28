import { useState, type FormEvent } from 'react';
import { Mail, MessageSquare, ArrowUpRight, ShieldCheck } from 'lucide-react';
import PageIntro from '@/components/PageIntro';

const supportEmail = 'support@unipledge.in';
const contactMethods = [
  { label: 'Student support', address: supportEmail, description: 'Questions about university listings, your account or the planning tools.', icon: Mail },
  { label: 'Partnerships', address: 'partners@unipledge.in', description: 'For universities and organizations interested in working with UniPledge.', icon: MessageSquare },
];

export default function Contact() {
  const [draftOpened, setDraftOpened] = useState(false);
  const [filled, setFilled] = useState(0);
  const [sent, setSent] = useState(0);

  function openEmailDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = String(fields.get('topic') || 'Support');
    const body = `${fields.get('message')}\n\nFrom ${fields.get('name')} (${fields.get('email')})`;
    const draft = `mailto:${supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraftOpened(true);
    setSent((count) => count + 1);
    window.location.href = draft;
  }

  /** The letter slides further out of the envelope as the form fills up. */
  function countFilled(event: FormEvent<HTMLFormElement>) {
    const fields = new FormData(event.currentTarget);
    setFilled(['name', 'email', 'message'].filter((name) => String(fields.get(name) ?? '').trim()).length);
  }

  return (
    <div className="up-shell up-interior">
      <PageIntro level={filled / 3} pulse={sent} scene="envelope" label="Contact UniPledge" title="How can we help?" description="Get in touch about your study abroad plans, your UniPledge account or a partnership." />

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="grid gap-4">
          {contactMethods.map(({ label, address, description, icon: Icon }) => (
            <a key={address} href={`mailto:${address}`} className="up-panel flex items-start gap-3 p-5 hover:!border-[var(--up-blue)] sm:p-6">
              <span className="up-icon-tile"><Icon size={22} aria-hidden="true" /></span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-3xl leading-none">{label}</span>
                <span className="mt-2 block text-sm text-[var(--up-graphite)]">{description}</span>
                <span className="mt-2 block break-all text-sm font-medium text-[var(--up-blue)]">{address}</span>
              </span>
              <ArrowUpRight size={17} className="shrink-0 text-[var(--up-blue)]" aria-hidden="true" />
            </a>
          ))}
          <div className="up-panel flex items-start gap-3 p-5">
            <ShieldCheck className="shrink-0 text-[var(--up-blue)]" size={20} aria-hidden="true" />
            <p className="text-sm leading-relaxed text-[var(--up-graphite)]">For admissions payments, use the university’s official payment channels and avoid transfers to personal accounts.</p>
          </div>
        </div>

        <section className="up-panel p-5 sm:p-8" aria-labelledby="contact-message">
          <h2 id="contact-message" className="up-section-title">Write to support</h2>
          <p className="mt-2 text-sm text-[var(--up-graphite)]">We’ll prepare a draft in your email app for you to review and send.</p>
          <form onSubmit={openEmailDraft} onInput={countFilled} className="mt-5 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="up-form-label">Name</label>
                <input id="contact-name" name="name" autoComplete="name" className="up-input" required />
              </div>
              <div>
                <label htmlFor="contact-email" className="up-form-label">Email</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" className="up-input" required />
              </div>
            </div>
            <div>
              <label htmlFor="contact-topic" className="up-form-label">Topic</label>
              <select id="contact-topic" name="topic" className="up-input">
                <option>Technical support</option>
                <option>Visa simulator feedback</option>
                <option>Education loans</option>
                <option>Partnerships</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="contact-message-body" className="up-form-label">Message</label>
              <textarea id="contact-message-body" name="message" rows={4} className="up-input resize-y py-3" required />
            </div>
            <button type="submit" className="up-button up-button-blue justify-self-start">Open email draft <ArrowUpRight size={17} aria-hidden="true" /></button>
            {draftOpened && <p role="status" className="text-sm text-[var(--up-graphite)]">Send your draft from your email app, or email <a href={`mailto:${supportEmail}`} className="text-[var(--up-blue)] underline">{supportEmail}</a> directly.</p>}
          </form>
        </section>
      </div>
    </div>
  );
}
