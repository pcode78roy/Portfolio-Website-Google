import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import type { SocialLink } from '../types/portfolio';

interface ContactSectionProps {
  email: string;
  location: string;
  availabilityNote: string;
  socials: SocialLink[];
}

export function ContactSection({
  email,
  location,
  availabilityNote,
  socials,
}: ContactSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!senderEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    senderName ? `Hello from ${senderName}` : 'Hello from your personal website'
  )}&body=${encodeURIComponent(
    senderName
      ? `${message}\n\n— ${senderName} (${senderEmail})`
      : message
  )}`;

  return (
    <section
      id="contact"
      className="border-t border-[#E2E5E9] bg-white py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-8 lg:col-span-5">
          <div className="space-y-4">
            <p className="text-sm font-medium text-[#525860]">Contact</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#111315] sm:text-4xl">
              Let’s talk about your next project.
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-[#525860]">
              {availabilityNote}
            </p>
          </div>

          <div className="space-y-4 border-t border-[#E2E5E9] pt-6">
            <div>
              <div className="text-xs text-[#525860]">Direct email</div>
              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${email}`}
                  className="font-display text-lg font-medium text-[#111315] underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:underline break-all"
                >
                  {email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#D8DCE2] bg-[#F6F7F8] px-3 py-1.5 text-xs font-medium text-[#111315] whitespace-nowrap shrink-0 transition-colors hover:bg-[#ECEEF1]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1D4ED8]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <div className="text-xs text-[#525860]">Based in</div>
              <p className="mt-1 text-sm font-medium text-[#111315]">
                {location}
              </p>
            </div>

            {socials.length > 0 && (
              <div className="pt-2">
                <div className="text-xs text-[#525860]">Elsewhere</div>
                <div className="mt-2 flex flex-wrap items-center gap-5">
                  {socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#111315] underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:underline"
                    >
                      {social.label}
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#525860]" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="rounded-2xl border border-[#E2E5E9] bg-[#F6F7F8] p-8 sm:p-10">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1D4ED8] text-white">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#111315]">
                Message ready to send
              </h3>
              <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-[#525860]">
                Thanks, {senderName}. Because this is a static personal website,
                click below to deliver your drafted message straight through
                your email client to {email}.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#111315] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8]"
                >
                  <Mail className="h-4 w-4" />
                  Open in email app
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setSenderName('');
                    setSenderEmail('');
                    setMessage('');
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-[#D8DCE2] bg-white px-5 py-2.5 text-sm font-medium text-[#111315] whitespace-nowrap shrink-0 transition-colors hover:bg-[#ECEEF1]"
                >
                  Write another note
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-2xl border border-[#E2E5E9] bg-[#F6F7F8] p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#111315]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name"
                    className="min-h-[44px] w-full rounded-lg border border-[#D8DCE2] bg-white px-3.5 py-2.5 text-[15px] text-[#111315] placeholder:text-[#7A828D] transition-colors focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#111315]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="min-h-[44px] w-full rounded-lg border border-[#D8DCE2] bg-white px-3.5 py-2.5 text-[15px] text-[#111315] placeholder:text-[#7A828D] transition-colors focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#111315]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me a little about what you are working on..."
                  className="w-full rounded-lg border border-[#D8DCE2] bg-white px-3.5 py-2.5 text-[15px] text-[#111315] placeholder:text-[#7A828D] transition-colors focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm font-medium text-[#B91C1C]"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#111315] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8]"
                >
                  Prepare message
                </button>
                <span className="text-xs text-[#525860]">
                  Replies usually within 1–2 business days.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
