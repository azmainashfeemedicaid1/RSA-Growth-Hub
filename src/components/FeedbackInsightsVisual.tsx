import {useState} from 'react';
import {ArrowRight, FileText, MessageSquare, PhoneCall} from 'lucide-react';

interface SignalChannel {
  id: 'conversations' | 'surveys' | 'openended';
  label: string;
  method: string;
  rawSignal: string;
  synthesizedFinding: string;
  managementAction: string;
  focusStage: string;
}

const CHANNELS: SignalChannel[] = [
  {
    id: 'conversations',
    label: 'Direct Customer Conversations',
    method: 'Independent 1-to-1 interviews',
    rawSignal:
      '“We liked the initial team, but after signing we weren’t sure who owned setup or when things would go live.”',
    synthesizedFinding:
      'Pattern identified: Sales-to-delivery handoff ambiguity is driving early buyer doubt within the first 21 days.',
    managementAction:
      'Introduce a standardized kickoff brief and single named onboarding owner within 48 hours of signing.',
    focusStage: 'Onboarding & Early Retention',
  },
  {
    id: 'surveys',
    label: 'Structured Diagnostic Surveys',
    method: 'Targeted CSAT & Effort tracking',
    rawSignal:
      'Illustrative pattern: High satisfaction on core service quality, contrasted with elevated effort ratings around billing questions.',
    synthesizedFinding:
      'Pattern identified: Administrative friction is eroding goodwill built by operational delivery teams.',
    managementAction:
      'Simplify invoice itemization and establish a direct billing resolution contact.',
    focusStage: 'Account Administration',
  },
  {
    id: 'openended',
    label: 'Open-Ended Feedback Analysis',
    method: 'Thematic coding & trend review',
    rawSignal:
      '“We would expand our usage if reporting matched what our leadership team reviews each month.”',
    synthesizedFinding:
      'Opportunity identified: Existing buyers are signaling an unmet reporting need before competitors address it.',
    managementAction:
      'Scope an executive monthly summary view and validate demand across top client cohorts.',
    focusStage: 'Unmet Value & Expansion',
  },
];

export function FeedbackInsightsVisual() {
  const [activeId, setActiveId] = useState<SignalChannel['id']>('conversations');
  const activeChannel = CHANNELS.find((c) => c.id === activeId) ?? CHANNELS[0];

  const getIcon = (id: SignalChannel['id']) => {
    if (id === 'conversations') return <PhoneCall className="w-4 h-4 shrink-0" />;
    if (id === 'surveys') return <FileText className="w-4 h-4 shrink-0" />;
    return <MessageSquare className="w-4 h-4 shrink-0" />;
  };

  return (
    <div
      className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm"
      aria-label="Interactive illustration showing how customer feedback is transformed into management insights"
    >
      {/* Top Bar */}
      <div className="px-5 py-3.5 bg-[#0B1F3A] text-white flex items-center justify-between gap-4">
        <div className="text-xs font-medium tracking-wide text-slate-200">
          Customer Signal-to-Decision Framework
        </div>
        <div className="text-xs font-mono text-[#5EEAD4] whitespace-nowrap">
          Illustrative Model
        </div>
      </div>

      {/* Interactive Channel Selector */}
      <div className="p-5 sm:p-6 space-y-5">
        <div>
          <p className="text-xs font-medium text-slate-500 mb-2.5">
            1. Select a customer listening channel to inspect synthesis
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {CHANNELS.map((channel) => {
              const isSelected = channel.id === activeId;
              return (
                <button
                  key={channel.id}
                  type="button"
                  onClick={() => setActiveId(channel.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-md text-left text-xs font-medium transition-colors duration-150 border focus-visible:outline-2 focus-visible:outline-[#0F766E] ${
                    isSelected
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-[#F6F8FA] text-[#0B1F3A] border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {getIcon(channel.id)}
                  <span className="truncate">{channel.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Transformation Flow Diagram */}
        <div className="space-y-3 pt-1">
          {/* Step A: Raw Customer Signal */}
          <div className="p-4 rounded-md bg-[#F6F8FA] border border-slate-200">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
              <span>01 · Captured Customer Voice</span>
              <span>{activeChannel.method}</span>
            </div>
            <p className="text-sm text-[#0B1F3A] leading-relaxed italic">
              {activeChannel.rawSignal}
            </p>
          </div>

          {/* Connector */}
          <div className="flex items-center justify-center py-0.5 text-[#0F766E]" aria-hidden="true">
            <div className="h-4 w-px bg-slate-300" />
            <span className="mx-3 text-xs font-medium text-[#0F766E] flex items-center gap-1.5">
              <span>Independent Thematic Analysis</span>
              <ArrowRight className="w-3.5 h-3.5 rotate-90" />
            </span>
            <div className="h-4 w-px bg-slate-300" />
          </div>

          {/* Step B: Synthesized Insight */}
          <div className="p-4 rounded-md bg-white border border-slate-200">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
              <span>02 · Evidence &amp; Root-Cause Insight</span>
              <span>{activeChannel.focusStage}</span>
            </div>
            <p className="text-sm font-medium text-[#0B1F3A] leading-relaxed">
              {activeChannel.synthesizedFinding}
            </p>
          </div>

          {/* Step C: Management Recommendation */}
          <div className="p-4 rounded-md bg-[#0F766E]/8 border border-[#0F766E]/25">
            <div className="text-xs font-medium text-[#0F766E] mb-1">
              03 · Practical Management Recommendation
            </div>
            <p className="text-sm text-[#0B1F3A] font-medium leading-relaxed">
              {activeChannel.managementAction}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
