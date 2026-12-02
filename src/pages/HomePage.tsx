import {ArrowRight, Check} from 'lucide-react';
import {
  HOW_RSA_HELPS_STEPS,
  PageId,
  PROBLEM_CARDS,
  SERVICES_DATA,
  SITE_CONFIG,
  VISUAL_ASSETS,
  WHY_RSA_POINTS,
} from '../data/siteContent';
import {FeedbackInsightsVisual} from '../components/FeedbackInsightsVisual';
import {SectionCtaBanner} from '../components/SectionCtaBanner';

interface HomePageProps {
  onNavigate: (page: PageId, anchorId?: string) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-b from-[#F6F8FA] to-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <p className="text-xs sm:text-sm font-medium text-[#0F766E] tracking-wide">
                  {SITE_CONFIG.brandPromise} · Serving Businesses in the US &amp; UK
                </p>

                <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.35rem)] font-bold tracking-tight text-[#0B1F3A] leading-[1.12]">
                  Your Customers Are Telling You What to Improve. Are You Listening?
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Discover why customers leave, what they really think and where your business can improve. RSA Growth Hub transforms customer feedback into actionable insights that help businesses make better decisions and grow.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#122B4E] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                  >
                    <span>Book a Discovery Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[#0B1F3A] bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                  >
                    Explore Our Services
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 space-y-1.5">
                <p className="font-display text-sm font-semibold text-[#0B1F3A]">
                  {SITE_CONFIG.tagline}
                </p>
                <p className="text-sm text-slate-600">
                  {SITE_CONFIG.supportingStatement}
                </p>
              </div>
            </div>

            {/* Hero Focal Visual: Feedback-to-Insights Synthesis */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <FeedbackInsightsVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM BUSINESSES OVERLOOK */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-medium text-[#0F766E]">
                The Blind Spot in Daily Operations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A] leading-tight">
                Running Your Business Is One Thing. Understanding Your Customers Is Another.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-slate-600 leading-relaxed">
                Businesses spend so much time managing their operations, employees and sales that they sometimes overlook one of their most valuable sources of business intelligence: their customers. Meanwhile, valuable signals go unnoticed.
              </p>
            </div>
          </div>

          {/* Four Problem Cards in Clean 2x2 Architectural Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROBLEM_CARDS.map((card) => (
              <article
                key={card.number}
                className="p-7 sm:p-8 bg-[#F6F8FA] border border-slate-200 rounded-lg flex flex-col justify-between gap-6 transition-colors duration-150 hover:border-slate-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                      Challenge {card.number}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                    {card.title}
                  </h3>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <p className="pt-4 border-t border-slate-200 text-sm text-slate-700 italic">
                  {card.reflectionQuestion}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW RSA HELPS */}
      <section className="py-16 sm:py-24 bg-[#0B1F3A] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-medium text-[#5EEAD4]">
              How RSA Growth Hub Helps
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
              We Turn Customer Experiences Into Business Intelligence.
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              We do not simply collect survey responses. We turn customer conversations, feedback and experiences into meaningful insights and practical recommendations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_RSA_HELPS_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-6 rounded-lg bg-[#122B4E]/70 border border-white/10 space-y-4"
              >
                <span className="inline-block font-mono text-sm font-medium text-[#5EEAD4] tabular-nums">
                  {step.number}
                </span>
                <h3 className="font-display text-xl font-semibold text-white">
                  {step.verb}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES (Asymmetric Layout) */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-[#0F766E]">
                Our Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A]">
                Focused Research Projects &amp; Ongoing Customer Insights
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#0F766E] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>View Full Services Detail</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Marquee Service Card (Col Span 7) */}
            <article className="lg:col-span-7 p-8 sm:p-10 bg-[#F6F8FA] border border-slate-200 rounded-lg flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="text-xs font-medium text-slate-500">
                  Service {SERVICES_DATA[0].code} · {SERVICES_DATA[0].engagementType}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
                  {SERVICES_DATA[0].title}
                </h3>
                <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                  {SERVICES_DATA[0].shortSummary}
                </p>
                <ul className="pt-2 space-y-2 text-sm text-slate-700">
                  {SERVICES_DATA[0].whatWeInvestigate.slice(0, 3).map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('services', SERVICES_DATA[0].id)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] hover:text-[#0B1F3A] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            {/* Stacked Secondary Service Cards (Col Span 5) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {SERVICES_DATA.slice(1).map((service) => (
                <article
                  key={service.id}
                  className="flex-1 p-7 bg-white border border-slate-200 rounded-lg flex flex-col justify-between gap-5 hover:border-slate-300 transition-colors duration-150"
                >
                  <div className="space-y-2.5">
                    <div className="text-xs font-medium text-slate-500">
                      Service {service.code} · {service.engagementType}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {service.shortSummary}
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('services', service.id)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] hover:text-[#0B1F3A] transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY RSA */}
      <section className="py-16 sm:py-24 bg-[#F6F8FA]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Editorial Visual + Heading */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-sm font-medium text-[#0F766E]">
                  Why RSA Growth Hub
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A] leading-tight">
                  An Independent Perspective. A Clearer Understanding.
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Customers speak differently when interviewed by an independent research partner rather than an internal sales or account manager. That objectivity changes the quality of decisions leadership can make.
                </p>
              </div>

              <div className="relative rounded-lg overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/10]">
                <img
                  src={VISUAL_ASSETS.heroBriefing}
                  alt="Executive management briefing reviewing bound customer research reports and trend analyses"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* 6 Structured Highlights */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_RSA_POINTS.map((item, idx) => (
                <div
                  key={item.title}
                  className="p-6 bg-white border border-slate-200 rounded-lg space-y-2.5"
                >
                  <div className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                    0{idx + 1}
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <SectionCtaBanner
            variant="subtle"
            body="Share what you suspect may be happening with retention, satisfaction, or unmet customer expectations—and explore whether independent research can bring clarity."
            buttonLabel="Book a Discovery Call"
            onNavigate={onNavigate}
          />
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <SectionCtaBanner onNavigate={onNavigate} variant="navy" />
    </div>
  );
}
