import { useMemo, useState, type FormEvent } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import type {
  InsightArticle,
  InsightTopic,
  SubstackConfig,
} from '../types/portfolio';

type TopicFilter = 'All' | InsightTopic;

const TOPIC_FILTERS: TopicFilter[] = [
  'All',
  'M&A Breakdowns',
  'Investment Research',
  'Business Analysis',
  'Corporate Finance',
];

interface InsightsSectionProps {
  insights: InsightArticle[];
  substack: SubstackConfig;
  coverImageUrl: string;
  onSelectArticle: (id: string) => void;
}

export function InsightsSection({
  insights,
  substack,
  coverImageUrl,
  onSelectArticle,
}: InsightsSectionProps) {
  const [topicFilter, setTopicFilter] = useState<TopicFilter>('All');
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [subError, setSubError] = useState('');
  const [subReady, setSubReady] = useState(false);
  const [coverError, setCoverError] = useState(false);

  const filteredInsights = useMemo(() => {
    if (topicFilter === 'All') return insights;
    return insights.filter((item) => item.topic === topicFilter);
  }, [insights, topicFilter]);

  const normalizedSubstackUrl = substack.url.trim().replace(/\/+$/, '');
  const subscribeHref = subscriberEmail.trim()
    ? `${normalizedSubstackUrl}/subscribe?email=${encodeURIComponent(
        subscriberEmail.trim()
      )}`
    : `${normalizedSubstackUrl}/subscribe`;

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!subscriberEmail.trim() || !subscriberEmail.includes('@')) {
      setSubError('Please enter a valid email address.');
      return;
    }
    setSubError('');
    setSubReady(true);
  };

  return (
    <section
      id="insights"
      className="border-t border-[#E1E5EB] bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="font-mono text-xs font-medium tracking-wide text-[#A68236]">
              INSIGHTS &amp; RESEARCH
            </p>
            <h2 className="text-balance text-3xl font-semibold tracking-[-0.025em] text-[#0B192C] sm:text-4xl">
              Writing on deals, valuation &amp; business fundamentals
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter insights by topic"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-md bg-[#F1F3F6] p-1"
          >
            {TOPIC_FILTERS.map((topic) => {
              const active = topicFilter === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTopicFilter(topic)}
                  className={`min-h-[36px] rounded-sm px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-white text-[#0B192C] shadow-xs'
                      : 'text-[#525C68] hover:text-[#0B192C]'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>

        {/* Substack Feature Banner */}
        <div className="mt-10 overflow-hidden rounded-xl border border-[#0B192C]/10 bg-[#0B192C] text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative min-h-[200px] overflow-hidden bg-[#07111E] lg:col-span-5">
              {!coverError ? (
                <img
                  src={coverImageUrl}
                  alt="Twilight financial district skyline reflecting subtle gold light against a deep navy sky."
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setCoverError(true)}
                  className="h-full w-full object-cover opacity-90"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-8 text-[#C8A85C]">
                  <BookOpen className="h-10 w-10" />
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B192C]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0B192C]/80" />
            </div>

            <div className="flex flex-col justify-center gap-5 p-7 sm:p-10 lg:col-span-7">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#C8A85C]">
                  <span>SUBSTACK PUBLICATION</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-white/75">{substack.handle}</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
                  {substack.publicationName}
                </h3>
                <p className="max-w-xl text-[15px] leading-relaxed text-white/80">
                  {substack.tagline}
                </p>
              </div>

              {subReady ? (
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href={subscribeHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C8A85C] px-5 py-2.5 text-sm font-semibold text-[#0B192C] whitespace-nowrap shrink-0 transition-colors hover:bg-[#D7BA73]"
                  >
                    Complete subscription on Substack
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubReady(false);
                      setSubscriberEmail('');
                    }}
                    className="text-xs font-medium text-white/75 underline underline-offset-4 hover:text-white"
                  >
                    Use another email
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  noValidate
                  className="flex flex-col gap-3 sm:flex-row sm:items-center"
                >
                  <label htmlFor="substack-email" className="sr-only">
                    Email address for Substack newsletter
                  </label>
                  <input
                    id="substack-email"
                    type="email"
                    value={subscriberEmail}
                    onChange={(e) => setSubscriberEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="min-h-[44px] flex-1 rounded-md border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/55 transition-colors focus:border-[#C8A85C] focus:bg-white/15 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#C8A85C] px-5 py-2.5 text-sm font-semibold text-[#0B192C] whitespace-nowrap shrink-0 transition-colors hover:bg-[#D7BA73]"
                  >
                    Subscribe on Substack
                  </button>
                  <a
                    href={normalizedSubstackUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1 px-2 text-sm font-medium text-white/85 whitespace-nowrap shrink-0 underline-offset-4 hover:text-white hover:underline"
                  >
                    Browse archive
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </form>
              )}
              {subError && (
                <p role="alert" className="text-xs font-medium text-[#F4B9B8]">
                  {subError}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Articles Grid */}
        {filteredInsights.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#E1E5EB] bg-[#F7F8FA] p-10 text-center">
            <p className="text-sm font-medium text-[#0B192C]">
              No articles published in this category yet.
            </p>
            <button
              type="button"
              onClick={() => setTopicFilter('All')}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-md border border-[#D4DAE3] bg-white px-4 py-2 text-xs font-medium text-[#0B192C] hover:bg-[#F1F3F6]"
            >
              Show all articles
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredInsights.map((article) => (
              <article key={article.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article.id)}
                  className="flex h-full flex-col justify-between border-t border-[#CFD6E0] pt-6 text-left transition-colors duration-150 hover:border-[#A68236] focus-visible:rounded-md"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#525C68]">
                      <span className="font-medium text-[#0B192C]">
                        {article.topic}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {article.date}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-serif text-[25px] font-semibold leading-snug text-[#0B192C] transition-colors duration-150 group-hover:text-[#A68236]">
                      {article.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#525C68]">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between pt-2 text-sm font-medium text-[#0B192C]">
                    <span className="inline-flex items-center gap-1.5 transition-colors group-hover:text-[#A68236]">
                      Read note
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                    {article.substackUrl && (
                      <span className="font-mono text-[11px] text-[#6B7685]">
                        Substack
                      </span>
                    )}
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
