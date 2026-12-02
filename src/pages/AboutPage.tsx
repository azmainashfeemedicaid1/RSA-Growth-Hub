import {ArrowRight, Check} from 'lucide-react';
import {PageId, SITE_CONFIG, VISUAL_ASSETS} from '../data/siteContent';
import {SectionCtaBanner} from '../components/SectionCtaBanner';

interface AboutPageProps {
  onNavigate: (page: PageId, anchorId?: string) => void;
}

const CLIENT_TYPES = [
  'Small & medium-sized businesses',
  'Service providers',
  'E-commerce businesses',
  'Hospitality companies',
  'Subscription businesses',
  'Growing organizations seeking deeper customer clarity',
];

const PRINCIPLES = [
  {
    number: '01',
    title: 'Independence Protects Truth',
    description:
      'Customers often soften criticism when speaking directly with the people who sold to them or manage their account. As an independent partner, RSA Growth Hub creates space for candid, constructive feedback.',
  },
  {
    number: '02',
    title: 'Context Matters More Than Volume',
    description:
      'Collecting hundreds of shallow scores rarely explains why behavior is shifting. We combine focused quantitative benchmarks with meaningful customer conversations to uncover root causes.',
  },
  {
    number: '03',
    title: 'Insights Must Serve Decisions',
    description:
      'Research is only valuable if management can act on it. Every deliverable is written for busy founders, operations leaders, and customer experience managers who need clarity on what to prioritize.',
  },
];

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div>
      {/* Hero / Mission */}
      <section className="bg-[#F6F8FA] border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-medium text-[#0F766E]">
                About {SITE_CONFIG.companyName}
              </p>
              <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight text-[#0B1F3A] leading-tight">
                Better Businesses Begin With Better Understanding.
              </h1>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                We believe that some of the most valuable opportunities for business improvement are hidden in the experiences of existing customers. Our mission is to help organizations listen more effectively, understand their customers more deeply and make informed decisions based on real customer experiences.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#122B4E] rounded-md transition-colors duration-150"
                >
                  <span>Request a Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center px-5 py-3 text-sm font-medium text-[#0B1F3A] bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors duration-150"
                >
                  Explore Our Services
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-slate-200 bg-slate-200 aspect-[16/10]">
                <img
                  src={VISUAL_ASSETS.aboutStudio}
                  alt="Modern executive advisory conference space with natural light and calm architectural lines"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Positioning & Principles */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-sm font-medium text-[#0F766E]">
                Our Role
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#0B1F3A] leading-tight">
                An Independent Customer Research &amp; Insights Partner
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-base text-slate-600 leading-relaxed">
              <p>
                Businesses spend significant energy managing daily operations, teams, delivery timelines, and sales targets. In that pace, it is easy for leadership to lose direct visibility into what customers actually experience—especially the small frustrations customers never formally report, or the quiet reasons former clients stop buying.
              </p>
              <p>
                {SITE_CONFIG.companyName} works alongside leadership teams across the {SITE_CONFIG.regions} to close that gap. We are not a call center or an automated survey tool. We design structured research, listen directly to your customers, interpret recurring patterns, and present clear recommendations your management team can act on.
              </p>
            </div>
          </div>

          {/* 3 Guiding Principles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="p-7 bg-[#F6F8FA] border border-slate-200 rounded-lg space-y-3"
              >
                <span className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                  {item.number}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Support & Engagement Structure */}
      <section className="py-16 sm:py-24 bg-[#F6F8FA] border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 p-8 bg-white border border-slate-200 rounded-lg space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Organizations We Partner With
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We work with businesses across the United States and United Kingdom that value retention, service quality, and evidence-led growth:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {CLIENT_TYPES.map((type) => (
                  <li key={type} className="flex items-start gap-2.5 text-sm text-[#0B1F3A]">
                    <Check className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" />
                    <span>{type}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 p-8 bg-white border border-slate-200 rounded-lg space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Flexible Engagement Models
              </h2>
              <div className="space-y-4">
                <div className="p-4 rounded-md bg-[#F6F8FA] border border-slate-200 space-y-1.5">
                  <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                    One-Time Research Projects
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Targeted investigations designed to answer specific management questions—such as understanding why churn increased, evaluating a customer journey, or exploring unmet customer needs.
                  </p>
                </div>
                <div className="p-4 rounded-md bg-[#F6F8FA] border border-slate-200 space-y-1.5">
                  <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                    Ongoing Monthly Insights Programmes
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Continuous Voice of Customer listening that tracks satisfaction trends, surfaces emerging friction early, and gives leadership a reliable monthly briefing.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <SectionCtaBanner
            variant="subtle"
            body="Let’s discuss what your organization is currently navigating and whether independent customer research could bring helpful clarity."
            buttonLabel="Book a Discovery Call"
            onNavigate={onNavigate}
          />
        </div>
      </section>

      <SectionCtaBanner onNavigate={onNavigate} variant="navy" />
    </div>
  );
}
