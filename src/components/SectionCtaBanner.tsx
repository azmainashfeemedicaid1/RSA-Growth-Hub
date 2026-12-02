import {ArrowRight} from 'lucide-react';
import {PageId} from '../data/siteContent';

interface SectionCtaBannerProps {
  headline?: string;
  body?: string;
  buttonLabel?: string;
  onNavigate: (page: PageId, anchorId?: string) => void;
  variant?: 'navy' | 'subtle';
}

export function SectionCtaBanner({
  headline = "What Could Your Customers Be Telling You That You're Not Hearing?",
  body = "Let's uncover the experiences, frustrations and opportunities that could help your business improve.",
  buttonLabel = 'Schedule a Discovery Call',
  onNavigate,
  variant = 'navy',
}: SectionCtaBannerProps) {
  if (variant === 'subtle') {
    return (
      <div className="bg-[#F6F8FA] border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
            Have a customer experience challenge?
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {body}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#0B1F3A] hover:bg-[#122B4E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
        >
          <span>{buttonLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <section className="bg-[#0B1F3A] text-white py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
            {headline}
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {body}
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#071426] bg-[#14B8A6] hover:bg-[#2DD4BF] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{buttonLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('how-it-works')}
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-white border border-white/25 hover:bg-white/10 rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              See How We Work
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
