import { useState, type FormEvent } from 'react';
import { Check, Copy, Download, Link2, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenCv: () => void;
}

export function ContactSection({ onOpenCv }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
    mailtoHref?: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setFeedback({
        type: 'error',
        text: 'Please complete all required fields before sending.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFeedback({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    )}`;

    setFeedback({
      type: 'success',
      text: `Thank you, ${trimmedName}. Your inquiry is prepared for ${PROFILE.email}.`,
      mailtoHref,
    });
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="bg-light-surface-container-low py-section-sm lg:py-section-lg"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        {/* Left Contact Details */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-body text-[12px] font-semibold leading-[16px] uppercase tracking-[0.12em] text-light-secondary">
              Contact
            </span>
            <h2 className="font-headline text-[24px] leading-[30px] tracking-[-0.3px] lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.5px] font-bold text-light-primary text-balance">
              Let&apos;s Start a Conversation.
            </h2>
            <p className="font-body text-[14px] leading-[22px] lg:text-[16px] lg:leading-[26px] text-light-on-surface-variant text-pretty">
              Have an opportunity, project, or professional collaboration in mind? I&apos;d love to connect.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm hover:border-light-primary transition-colors duration-150">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-gutter-md min-w-0 flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
              >
                <Mail className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
                <div className="flex flex-col min-w-0">
                  <span className="font-body text-[12px] font-semibold leading-[16px] tracking-[0.8px] text-light-secondary">
                    Email
                  </span>
                  <span className="font-body text-[15px] lg:text-[16px] leading-[24px] text-light-primary truncate">
                    {PROFILE.email}
                  </span>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-light-surface-container-low border border-light-outline-variant text-light-primary font-body text-[12px] font-semibold whitespace-nowrap shrink-0 hover:border-light-primary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-md">
              <Phone className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-body text-[12px] font-semibold leading-[16px] tracking-[0.8px] text-light-secondary">
                  Phone
                </span>
                <span className="font-body text-[15px] lg:text-[16px] leading-[24px] text-light-on-surface-variant">
                  {PROFILE.phoneDisplay} · {PROFILE.phoneNote}
                </span>
              </div>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-md">
              <Link2 className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-body text-[12px] font-semibold leading-[16px] tracking-[0.8px] text-light-secondary">
                  Professional Links
                </span>
                <span className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                  LinkedIn &amp; Portfolio Briefs Available on Request
                </span>
              </div>
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-body text-[14px] font-semibold leading-[20px] tracking-[0.2px] whitespace-nowrap shrink-0 hover:border-light-primary hover:bg-light-surface transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <Download className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </button>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md lg:rounded-lg p-gutter-lg lg:p-gutter-xl">
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-[12px] font-semibold leading-[16px] tracking-[0.8px] text-light-primary">
                  Name
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-[16px] leading-[24px] text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-[12px] font-semibold leading-[16px] tracking-[0.8px] text-light-primary">
                  Email
                </span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-4 h-4 text-light-on-surface-variant absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.com"
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-gutter-md py-2.5 font-body text-[16px] leading-[24px] text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-[12px] font-semibold leading-[16px] tracking-[0.8px] text-light-primary">
                Subject
              </span>
              <input
                type="text"
                name="subject"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Collaboration, role, or inquiry"
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-[16px] leading-[24px] text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-[12px] font-semibold leading-[16px] tracking-[0.8px] text-light-primary">
                Message
              </span>
              <textarea
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about your inquiry..."
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-[16px] leading-[24px] text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-light-primary text-light-on-primary font-body text-[14px] font-semibold leading-[20px] tracking-[0.2px] whitespace-nowrap shrink-0 hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Get in Touch</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>

              {feedback && (
                <div
                  role="status"
                  className={`flex flex-wrap items-center gap-2 font-body text-[14px] leading-[22px] ${
                    feedback.type === 'error'
                      ? 'text-light-error'
                      : 'text-light-primary'
                  }`}
                >
                  <span>{feedback.text}</span>
                  {feedback.mailtoHref && (
                    <a
                      href={feedback.mailtoHref}
                      className="font-semibold underline underline-offset-4 hover:text-light-secondary"
                    >
                      Open in Mail App
                    </a>
                  )}
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
