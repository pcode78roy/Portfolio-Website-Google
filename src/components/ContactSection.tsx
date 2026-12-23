import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { copyText } from '../utils/clipboard';

interface ContactSectionProps {
  email: string;
  linkedinUrl: string;
  substackUrl: string;
  location: string;
  availability: string;
}

export function ContactSection({
  email,
  linkedinUrl,
  substackUrl,
  location,
  availability,
}: ContactSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('Opportunity / Discussion');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyText(email);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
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
    `[${subject}] ${senderName}${senderOrg ? ` — ${senderOrg}` : ''}`
  )}&body=${encodeURIComponent(
    `${message}\n\n— ${senderName}${
      senderOrg ? `, ${senderOrg}` : ''
    } (${senderEmail})`
  )}`;

  return (
    <section
      id="contact"
      className="border-t border-[#E1E5EB] bg-[#F7F8FA] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-8 lg:col-span-5">
          <div className="space-y-3">
            <p className="font-mono text-xs font-medium tracking-wide text-[#A68236]">
              CONTACT
            </p>
            <h2 className="text-balance text-3xl font-semibold tracking-[-0.025em] text-[#0B192C] sm:text-4xl">
              Connect for roles, research &amp; deal discussions
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-[#525C68]">
              {availability}
            </p>
          </div>

          <div className="space-y-5 border-t border-[#E1E5EB] pt-6">
            <div>
              <div className="text-xs font-medium text-[#525C68]">
                Direct email
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${email}`}
                  className="text-base font-semibold text-[#0B192C] underline-offset-4 transition-colors hover:text-[#A68236] hover:underline break-all"
                >
                  {email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#D4DAE3] bg-white px-3 py-1.5 text-xs font-medium text-[#0B192C] whitespace-nowrap shrink-0 transition-colors hover:bg-[#ECEFF3]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#A68236]" />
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
              <div className="text-xs font-medium text-[#525C68]">Location</div>
              <p className="mt-1 text-sm font-medium text-[#1C2127]">
                {location}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-semibold text-[#0B192C] underline decoration-[#C8A85C] underline-offset-4 transition-colors hover:text-[#A68236]"
              >
                LinkedIn Profile
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={substackUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-semibold text-[#0B192C] underline decoration-[#D4DAE3] underline-offset-4 transition-colors hover:text-[#A68236] hover:decoration-[#C8A85C]"
              >
                Substack Newsletter
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="rounded-xl border border-[#E1E5EB] bg-white p-8 sm:p-10">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B192C] text-[#C8A85C]">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#0B192C]">
                Your inquiry is ready to send
              </h3>
              <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-[#525C68]">
                Thank you, {senderName}. Open your email client below to send
                this formatted note directly to {email}.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0B192C] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#142842]"
                >
                  <Mail className="h-4 w-4 text-[#C8A85C]" />
                  Open in email client
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setSenderName('');
                    setSenderOrg('');
                    setSenderEmail('');
                    setMessage('');
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-md border border-[#D4DAE3] bg-white px-5 py-2.5 text-sm font-medium text-[#0B192C] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F7F8FA]"
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-xl border border-[#E1E5EB] bg-white p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#0B192C]"
                  >
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name"
                    className="min-h-[44px] w-full rounded-md border border-[#D4DAE3] bg-[#F7F8FA] px-3.5 py-2.5 text-[15px] text-[#1C2127] placeholder:text-[#7A8491] transition-colors focus:border-[#0B192C] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-org"
                    className="block text-sm font-medium text-[#0B192C]"
                  >
                    Firm / Organization
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={senderOrg}
                    onChange={(e) => setSenderOrg(e.target.value)}
                    placeholder="Optional"
                    className="min-h-[44px] w-full rounded-md border border-[#D4DAE3] bg-[#F7F8FA] px-3.5 py-2.5 text-[15px] text-[#1C2127] placeholder:text-[#7A8491] transition-colors focus:border-[#0B192C] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#0B192C]"
                  >
                    Work or personal email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@firm.com"
                    className="min-h-[44px] w-full rounded-md border border-[#D4DAE3] bg-[#F7F8FA] px-3.5 py-2.5 text-[15px] text-[#1C2127] placeholder:text-[#7A8491] transition-colors focus:border-[#0B192C] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#0B192C]"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="min-h-[44px] w-full rounded-md border border-[#D4DAE3] bg-[#F7F8FA] px-3 py-2.5 text-[15px] text-[#1C2127] transition-colors focus:border-[#0B192C] focus:bg-white focus:outline-none"
                  >
                    <option value="Opportunity / Discussion">
                      Opportunity / Recruiting
                    </option>
                    <option value="Research / Collaboration">
                      Research / Collaboration
                    </option>
                    <option value="Substack / Writing">
                      Substack / Writing Inquiry
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#0B192C]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context on the role, deal study, or discussion topic..."
                  className="w-full rounded-md border border-[#D4DAE3] bg-[#F7F8FA] px-3.5 py-2.5 text-[15px] text-[#1C2127] placeholder:text-[#7A8491] transition-colors focus:border-[#0B192C] focus:bg-white focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-[#B42318]">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#0B192C] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#142842]"
                >
                  Send inquiry
                </button>
                <span className="text-xs text-[#525C68]">
                  Direct email draft via your mail client.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
