import {ArrowRight, Check} from 'lucide-react';
import {
  MEASUREMENT_FRAMEWORKS,
  PageId,
  RESEARCH_METHODS,
  SERVICES_DATA,
  VISUAL_ASSETS,
} from '../data/siteContent';
import {SectionCtaBanner} from '../components/SectionCtaBanner';

interface ServicesPageProps {
  onNavigate: (page: PageId, anchorId?: string) => void;
}

export function ServicesPage({onNavigate}: ServicesPageProps) {
  const scrollToService = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F6F8FA] border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#0F766E]">
              Research &amp; Insights Services
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight text-[#0B1F3A] leading-tight">
              Interpretation and Practical Recommendations—Not Just Raw Survey Exports.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Whether you need a one-time diagnostic investigation into customer attrition or an ongoing monthly Voice of Customer programme, every engagement delivers evidence-backed interpretation tailored to management decisions.
            </p>
          </div>

          {/* Interactive Service Quick-Jump Bar */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {SERVICES_DATA.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToService(service.id)}
                className="px-4 py-2 text-xs sm:text-sm font-medium text-[#0B1F3A] bg-white border border-slate-300 hover:border-[#0B1F3A] rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                {service.code}. {service.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Breakdowns */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {SERVICES_DATA.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 pt-12 first:pt-0 border-t first:border-t-0 border-slate-200 space-y-10"
            >
              {/* Service Header */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-3">
                  <div className="text-xs font-medium text-[#0F766E]">
                    Service {service.code} · {service.engagementType}
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A] tracking-tight">
                    {service.title}
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {service.shortSummary}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] hover:text-[#0B1F3A] transition-colors duration-150"
                    >
                      <span>Discuss This Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Business Problem Addressed */}
                <div className="lg:col-span-7 p-6 sm:p-7 bg-[#F6F8FA] border border-slate-200 rounded-lg space-y-2.5">
                  <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">
                    What Business Problem It Addresses
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {service.problemAddressed}
                  </p>
                </div>
              </div>

              {/* Structured 4-Part Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 sm:p-7 border border-slate-200 rounded-lg space-y-4">
                  <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                    What RSA Investigates
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.whatWeInvestigate.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 sm:p-7 border border-slate-200 rounded-lg space-y-4">
                  <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                    How the Research Is Conducted
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.howConducted.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 sm:p-7 border border-slate-200 rounded-lg space-y-4 bg-[#F6F8FA]/60">
                  <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                    What You Receive
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                    {service.clientReceives.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 sm:p-7 border border-slate-200 rounded-lg space-y-5">
                  <div className="space-y-3">
                    <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                      Decisions These Findings Support
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-600 leading-relaxed">
                      {service.decisionsSupported.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-slate-200 space-y-2">
                    <h4 className="font-display text-xs font-semibold text-slate-500">
                      Ideal Organizations (Engagement 0{index + 1})
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {service.idealClients.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Research Methods & Measurement Frameworks */}
      <section className="py-16 sm:py-24 bg-[#F6F8FA] border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-sm font-medium text-[#0F766E]">
                Research Methods &amp; Measurement
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A] leading-tight">
                Structured Quantitative Metrics Paired With Candid Human Conversations.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Scores alone rarely tell management what to change. We pair proven customer experience metrics—such as CSAT, NPS, and Customer Effort Score (CES)—with direct interviews and qualitative coding so you understand both what is happening and why.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-slate-200 bg-white aspect-[4/3]">
                <img
                  src={VISUAL_ASSETS.researchMethods}
                  alt="Qualitative interview guide and customer journey mapping workbook on a stone desk"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-left-top scale-105"
                />
              </div>
            </div>
          </div>

          {/* 8 Core Research Methods */}
          <div className="space-y-6">
            <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
              Core Research Methods We Deploy
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {RESEARCH_METHODS.map((method, idx) => (
                <div
                  key={method.title}
                  className="p-6 bg-white border border-slate-200 rounded-lg space-y-2.5"
                >
                  <div className="font-mono text-xs text-[#0F766E] tabular-nums">
                    0{idx + 1}
                  </div>
                  <h4 className="font-display text-base font-semibold text-[#0B1F3A]">
                    {method.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {method.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Measurement Frameworks: CSAT, NPS, CES */}
          <div className="bg-white border border-slate-200 rounded-lg p-7 sm:p-9 space-y-6">
            <div className="space-y-2 max-w-2xl">
              <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                Measurement Frameworks Applied Where Appropriate
              </h3>
              <p className="text-sm text-slate-600">
                Metrics are selected based on the business question at hand and always interpreted alongside qualitative context.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {MEASUREMENT_FRAMEWORKS.map((fw) => (
                <div key={fw.metric} className="space-y-2 pt-4 md:pt-0 border-t md:border-t-0 md:border-l first:border-t-0 first:border-l-0 border-slate-200 md:pl-6 first:pl-0">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-lg font-semibold text-[#0F766E]">
                      {fw.metric}
                    </span>
                    <span className="text-sm font-semibold text-[#0B1F3A]">
                      {fw.fullName}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {fw.purpose}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <SectionCtaBanner
            variant="subtle"
            body="Unsure whether a one-time investigation or an ongoing Voice of Customer programme fits your current stage? Let's talk through your priorities."
            buttonLabel="Book a Discovery Call"
            onNavigate={onNavigate}
          />
        </div>
      </section>

      <SectionCtaBanner onNavigate={onNavigate} variant="navy" />
    </div>
  );
}
