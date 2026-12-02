import {ArrowUpRight} from 'lucide-react';
import {NAV_ITEMS, PageId, SITE_CONFIG} from '../data/siteContent';

interface FooterProps {
  onNavigate: (page: PageId, anchorId?: string) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#071426] text-slate-300 border-t border-[#122B4E]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block font-display text-xl font-bold tracking-tight text-white whitespace-nowrap"
            >
              {SITE_CONFIG.companyName}
            </a>
            <p className="text-sm leading-relaxed text-slate-300 max-w-md">
              Independent customer experience research, Voice of Customer programmes, and practical management insights.
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>{SITE_CONFIG.brandPromise}</span>
              <span aria-hidden="true">·</span>
              <span>Serving businesses in the {SITE_CONFIG.regions}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-slate-300 hover:text-white transition-colors duration-150"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Engagement */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Have a customer experience challenge?
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Discuss what you want to understand about your customers in an initial discovery conversation.
            </p>
            <div className="flex flex-col items-start gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#071426] bg-[#14B8A6] hover:bg-[#2DD4BF] rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                <span>Schedule a Discovery Call</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="text-sm text-slate-300 hover:text-white underline underline-offset-4 decoration-white/25 transition-colors duration-150"
              >
                {SITE_CONFIG.contactEmail}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {year} {SITE_CONFIG.companyName}. All rights reserved.</p>
          <p>Independent Customer Research &amp; Business Insights Consultancy</p>
        </div>
      </div>
    </footer>
  );
}
