import {useState} from 'react';
import {AlertCircle, CheckCircle2, Info} from 'lucide-react';
import {
  FIVE_STEP_PROCESS,
  PageId,
  SAMPLE_REPORT_ILLUSTRATION,
} from '../data/siteContent';
import {SectionCtaBanner} from '../components/SectionCtaBanner';

interface HowItWorksPageProps {
  onNavigate: (page: PageId, anchorId?: string) => void;
}

type ReportTab = 'themes' | 'journey' | 'recommendations';

export function HowItWorksPage({onNavigate}: HowItWorksPageProps) {
  const [activeTab, setActiveTab] = useState<ReportTab>('themes');

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F6F8FA] border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-medium text-[#0F766E]">
            Our Five-Step Methodology
          </p>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight text-[#0B1F3A] max-w-3xl leading-tight">
            From Management Questions to Clear, Evidence-Based Decisions.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Our process is structured to minimize burden on your internal team, respect your customers’ time, and conclude with practical actions rather than unread spreadsheets.
          </p>
        </div>
      </section>

      {/* Five-Step Process */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-4">
            {FIVE_STEP_PROCESS.map((item) => (
              <div
                key={item.step}
                className="p-6 sm:p-8 bg-white border border-slate-200 rounded-lg grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:border-slate-300 transition-colors duration-150"
              >
                <div className="lg:col-span-4 flex items-baseline gap-4">
                  <span className="font-mono text-2xl font-semibold text-[#0F766E] tabular-nums shrink-0">
                    {item.step}
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0B1F3A]">
                    {item.title}
                  </h2>
                </div>

                <div className="lg:col-span-5 space-y-2">
                  <p className="text-base font-medium text-[#0B1F3A] leading-relaxed">
                    {item.summary}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                <div className="lg:col-span-3 lg:text-right space-y-1">
                  <div className="text-xs font-medium text-slate-500">
                    Stage Deliverable
                  </div>
                  <div className="text-sm font-medium text-[#0B1F3A]">
                    {item.output}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Report Preview / Illustrative Insights Dashboard */}
      <section className="py-16 sm:py-24 bg-[#F6F8FA] border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-medium text-[#0F766E]">
              Sample Deliverable Preview
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#0B1F3A]">
              What an RSA Growth Hub Management Report Looks Like
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Explore the interactive demonstration below to see how customer feedback is organized into clear friction themes, journey diagnostics, and prioritized leadership recommendations.
            </p>
          </div>

          {/* Explicit Non-Real Data Disclaimer */}
          <div
            role="note"
            className="flex items-start gap-3 p-4 bg-[#0B1F3A] text-white rounded-lg"
          >
            <Info className="w-5 h-5 text-[#5EEAD4] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              <strong className="font-semibold text-white">Illustrative Demonstration:</strong>{' '}
              {SAMPLE_REPORT_ILLUSTRATION.disclaimer}
            </p>
          </div>

          {/* Interactive Sample Report Container */}
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
            {/* Report Header */}
            <div className="px-6 py-5 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs text-slate-500">
                  {SAMPLE_REPORT_ILLUSTRATION.methodologyNote}
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
                  {SAMPLE_REPORT_ILLUSTRATION.scenarioTitle}
                </h3>
              </div>

              {/* Interactive Report View Tabs */}
              <div
                role="tablist"
                aria-label="Sample report sections"
                className="inline-flex items-center gap-1 p-1 bg-[#F6F8FA] border border-slate-200 rounded-lg self-start lg:self-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'themes'}
                  onClick={() => setActiveTab('themes')}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap ${
                    activeTab === 'themes'
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  Feedback Themes
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'journey'}
                  onClick={() => setActiveTab('journey')}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap ${
                    activeTab === 'journey'
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  Journey Diagnostics
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'recommendations'}
                  onClick={() => setActiveTab('recommendations')}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap ${
                    activeTab === 'recommendations'
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  Recommendations
                </button>
              </div>
            </div>

            {/* Tab Panel Content */}
            <div className="p-6 sm:p-8">
              {activeTab === 'themes' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
                    <h4 className="font-display text-base font-semibold text-[#0B1F3A]">
                      Illustrative Thematic Breakdown of Open-Ended Responses
                    </h4>
                    <span className="text-xs font-mono text-slate-500">
                      Sample Distribution (100% Total Mentions)
                    </span>
                  </div>

                  <div className="space-y-5">
                    {SAMPLE_REPORT_ILLUSTRATION.themes.map((item) => (
                      <div
                        key={item.theme}
                        className="p-5 rounded-md bg-[#F6F8FA] border border-slate-200 space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="space-y-0.5">
                            <h5 className="font-display text-base font-semibold text-[#0B1F3A]">
                              {item.theme}
                            </h5>
                            <div className="text-xs text-slate-500">
                              {item.frequencyLabel} · Theme Classification: {item.sentiment}
                            </div>
                          </div>
                          <div className="font-mono text-sm font-semibold text-[#0B1F3A] tabular-nums">
                            {item.sharePercent}% of sample mentions
                          </div>
                        </div>

                        {/* Bar indicator */}
                        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              item.sentiment === 'Strength'
                                ? 'bg-[#0F766E]'
                                : 'bg-[#0B1F3A]'
                            }`}
                            style={{width: `${item.sharePercent}%`}}
                          />
                        </div>

                        <p className="text-sm text-slate-700 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'journey' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
                    <h4 className="font-display text-base font-semibold text-[#0B1F3A]">
                      Illustrative Customer Journey Touchpoint Assessment
                    </h4>
                    <span className="text-xs font-mono text-slate-500">
                      Sample 5-Point Scale
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                          <th className="py-3 pr-4">Journey Stage</th>
                          <th className="py-3 px-4">Illustrative Score</th>
                          <th className="py-3 px-4">Assessment</th>
                          <th className="py-3 pl-4">Synthesized Observation</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-sm">
                        {SAMPLE_REPORT_ILLUSTRATION.journeyStages.map((row) => (
                          <tr key={row.stage}>
                            <td className="py-4 pr-4 font-semibold text-[#0B1F3A] whitespace-nowrap">
                              {row.stage}
                            </td>
                            <td className="py-4 px-4 font-mono tabular-nums text-[#0B1F3A] whitespace-nowrap">
                              {row.illustrativeScore}{' '}
                              <span className="text-xs text-slate-500">({row.metricType})</span>
                            </td>
                            <td className="py-4 px-4 whitespace-nowrap">
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B1F3A]">
                                {row.status === 'Strong' ? (
                                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                                ) : (
                                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                                )}
                                <span>{row.status}</span>
                              </span>
                            </td>
                            <td className="py-4 pl-4 text-slate-600 leading-relaxed min-w-[260px]">
                              {row.observation}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'recommendations' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
                    <h4 className="font-display text-base font-semibold text-[#0B1F3A]">
                      Illustrative Management Recommendations Roadmap
                    </h4>
                    <span className="text-xs font-mono text-slate-500">
                      Sample Action Plan
                    </span>
                  </div>

                  <div className="space-y-4">
                    {SAMPLE_REPORT_ILLUSTRATION.recommendations.map((rec) => (
                      <div
                        key={rec.priority}
                        className="p-5 rounded-md bg-[#F6F8FA] border border-slate-200 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#0F766E]">
                          <span>{rec.priority}</span>
                          <span className="text-slate-600">{rec.horizon}</span>
                        </div>
                        <h5 className="font-display text-base font-semibold text-[#0B1F3A]">
                          {rec.recommendation}
                        </h5>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {rec.rationale}
                        </p>
                        <div className="pt-2 border-t border-slate-200 text-xs text-slate-600">
                          <strong className="font-semibold text-[#0B1F3A]">
                            Decision Impact:
                          </strong>{' '}
                          {rec.expectedDecisionImpact}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <SectionCtaBanner
            variant="subtle"
            body="Want to see how a research engagement would be structured around your own customer questions?"
            buttonLabel="Schedule a Discovery Call"
            onNavigate={onNavigate}
          />
        </div>
      </section>

      <SectionCtaBanner onNavigate={onNavigate} variant="navy" />
    </div>
  );
}
