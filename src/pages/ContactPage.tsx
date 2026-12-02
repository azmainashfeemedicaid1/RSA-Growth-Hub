import {FormEvent, useState} from 'react';
import {AlertCircle, CheckCircle2, Mail, MapPin, Clock} from 'lucide-react';
import {INDUSTRY_OPTIONS, INQUIRY_STARTERS, SITE_CONFIG} from '../data/siteContent';

interface FormValues {
  fullName: string;
  businessEmail: string;
  companyName: string;
  website: string;
  industry: string;
  challenge: string;
  preferredContact: 'email' | 'call';
}

interface FormErrors {
  fullName?: string;
  businessEmail?: string;
  companyName?: string;
  website?: string;
  industry?: string;
  challenge?: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  businessEmail: '',
  companyName: '',
  website: '',
  industry: '',
  challenge: '',
  preferredContact: 'call',
};

export function ContactPage() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!data.businessEmail.trim()) {
      nextErrors.businessEmail = 'Please enter your business email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.businessEmail.trim())) {
      nextErrors.businessEmail = 'Please enter a valid email address (for example, name@company.com).';
    }
    if (!data.companyName.trim()) {
      nextErrors.companyName = 'Please enter your company name.';
    }
    if (data.website.trim()) {
      const normalized = data.website.trim().startsWith('http')
        ? data.website.trim()
        : `https://${data.website.trim()}`;
      try {
        const parsed = new URL(normalized);
        if (!parsed.hostname.includes('.')) {
          nextErrors.website = 'Please enter a valid website domain (for example, company.com).';
        }
      } catch {
        nextErrors.website = 'Please enter a valid website URL.';
      }
    }
    if (!data.industry) {
      nextErrors.industry = 'Please select your industry.';
    }
    if (!data.challenge.trim() || data.challenge.trim().length < 15) {
      nextErrors.challenge =
        'Please share a brief note (at least 15 characters) on what you would like to understand about your customers.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Brief realistic confirmation transition (200ms)
    setTimeout(() => {
      setSubmittedData(values);
      setIsSubmitting(false);
    }, 180);
  };

  const handleChange = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (field in errors) {
      setErrors((prev) => ({...prev, [field]: undefined}));
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedData(null);
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#F6F8FA] border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-medium text-[#0F766E]">
            Request a Consultation
          </p>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight text-[#0B1F3A] max-w-3xl leading-tight">
            Let&apos;s Understand What Your Customers Are Really Experiencing.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Tell us a little about your business and the questions on your mind. There is no high-pressure sales pitch—just a thoughtful conversation about what your customers may be seeing that your team is missing.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Consultation Form or Confirmation */}
            <div className="lg:col-span-7">
              {submittedData ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-8 bg-[#F6F8FA] border border-[#0F766E]/30 rounded-lg space-y-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#0F766E] shrink-0 mt-0.5" />
                    <div className="space-y-1.5">
                      <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                        Consultation Request Received
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        Thank you, {submittedData.fullName}. We have noted your inquiry for{' '}
                        <strong className="font-semibold text-[#0B1F3A]">
                          {submittedData.companyName}
                        </strong>{' '}
                        and will respond via{' '}
                        {submittedData.preferredContact === 'call'
                          ? 'email to arrange a discovery call'
                          : 'email'}{' '}
                        within one business day.
                      </p>
                    </div>
                  </div>

                  <div className="p-5 bg-white border border-slate-200 rounded-md space-y-3 text-sm">
                    <div className="font-display font-semibold text-[#0B1F3A]">
                      Summary of Your Request
                    </div>
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <div>
                        <dt className="text-slate-500">Business Email</dt>
                        <dd className="font-medium text-[#0B1F3A]">{submittedData.businessEmail}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Industry</dt>
                        <dd className="font-medium text-[#0B1F3A]">{submittedData.industry}</dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-slate-500">Customer Research Focus</dt>
                        <dd className="text-slate-700 mt-0.5 leading-relaxed">
                          {submittedData.challenge}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 text-sm font-medium text-[#0B1F3A] bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors duration-150"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="p-6 sm:p-8 bg-white border border-slate-200 rounded-lg space-y-6"
                >
                  {Object.values(errors).some(Boolean) && (
                    <div
                      role="alert"
                      className="p-4 rounded-md bg-red-50 border border-red-200 flex items-start gap-2.5 text-sm text-red-900"
                    >
                      <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                      <span>
                        Please review the highlighted fields below before requesting a consultation.
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-[#0B1F3A]"
                      >
                        Full name <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={values.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        placeholder="Jane Morgan"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 ${
                          errors.fullName
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-[#0F766E]'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="fullName-error" className="text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    {/* Business Email */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="businessEmail"
                        className="block text-sm font-medium text-[#0B1F3A]"
                      >
                        Business email <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="businessEmail"
                        name="businessEmail"
                        type="email"
                        required
                        value={values.businessEmail}
                        onChange={(e) => handleChange('businessEmail', e.target.value)}
                        aria-invalid={Boolean(errors.businessEmail)}
                        aria-describedby={errors.businessEmail ? 'businessEmail-error' : undefined}
                        placeholder="jane@company.com"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 ${
                          errors.businessEmail
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-[#0F766E]'
                        }`}
                      />
                      {errors.businessEmail && (
                        <p id="businessEmail-error" className="text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.businessEmail}</span>
                        </p>
                      )}
                    </div>

                    {/* Company Name */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="companyName"
                        className="block text-sm font-medium text-[#0B1F3A]"
                      >
                        Company name <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        required
                        value={values.companyName}
                        onChange={(e) => handleChange('companyName', e.target.value)}
                        aria-invalid={Boolean(errors.companyName)}
                        aria-describedby={errors.companyName ? 'companyName-error' : undefined}
                        placeholder="Northbridge Services Ltd"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 ${
                          errors.companyName
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-[#0F766E]'
                        }`}
                      />
                      {errors.companyName && (
                        <p id="companyName-error" className="text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.companyName}</span>
                        </p>
                      )}
                    </div>

                    {/* Website */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="website"
                        className="block text-sm font-medium text-[#0B1F3A]"
                      >
                        Website <span className="text-xs font-normal text-slate-500">(optional)</span>
                      </label>
                      <input
                        id="website"
                        name="website"
                        type="url"
                        value={values.website}
                        onChange={(e) => handleChange('website', e.target.value)}
                        aria-invalid={Boolean(errors.website)}
                        aria-describedby={errors.website ? 'website-error' : undefined}
                        placeholder="https://company.com"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 ${
                          errors.website
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-[#0F766E]'
                        }`}
                      />
                      {errors.website && (
                        <p id="website-error" className="text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.website}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Industry */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="industry"
                      className="block text-sm font-medium text-[#0B1F3A]"
                    >
                      Industry <span className="text-red-700">*</span>
                    </label>
                    <select
                      id="industry"
                      name="industry"
                      required
                      value={values.industry}
                      onChange={(e) => handleChange('industry', e.target.value)}
                      aria-invalid={Boolean(errors.industry)}
                      aria-describedby={errors.industry ? 'industry-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 ${
                        errors.industry
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-slate-300 focus:border-[#0F766E]'
                      }`}
                    >
                      <option value="">Select your industry</option>
                      {INDUSTRY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.industry && (
                      <p id="industry-error" className="text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.industry}</span>
                      </p>
                    )}
                  </div>

                  {/* Research Question / Challenge */}
                  <div className="space-y-2">
                    <label
                      htmlFor="challenge"
                      className="block text-sm font-medium text-[#0B1F3A]"
                    >
                      What would you like to understand about your customers?{' '}
                      <span className="text-red-700">*</span>
                    </label>
                    <textarea
                      id="challenge"
                      name="challenge"
                      rows={4}
                      required
                      value={values.challenge}
                      onChange={(e) => handleChange('challenge', e.target.value)}
                      aria-invalid={Boolean(errors.challenge)}
                      aria-describedby={errors.challenge ? 'challenge-error' : undefined}
                      placeholder="For example: Why certain customers are not renewing, where friction occurs after onboarding, or what improvements customers value most..."
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 ${
                        errors.challenge
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-slate-300 focus:border-[#0F766E]'
                      }`}
                    />
                    {errors.challenge && (
                      <p id="challenge-error" className="text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.challenge}</span>
                      </p>
                    )}

                    {/* Helpful Clickable Topic Starters */}
                    <div className="pt-1 space-y-1.5">
                      <p className="text-xs text-slate-500">
                        Common topics (click to insert):
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {INQUIRY_STARTERS.map((starter) => (
                          <button
                            key={starter}
                            type="button"
                            onClick={() => handleChange('challenge', starter)}
                            className="text-left text-xs px-2.5 py-1.5 rounded bg-[#F6F8FA] hover:bg-slate-200/70 text-slate-700 border border-slate-200 transition-colors duration-150"
                          >
                            {starter}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Preferred Contact Method */}
                  <fieldset className="space-y-2">
                    <legend className="text-sm font-medium text-[#0B1F3A]">
                      Preferred contact method
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label
                        className={`flex items-center gap-3 p-3.5 rounded-md border cursor-pointer transition-colors duration-150 ${
                          values.preferredContact === 'call'
                            ? 'border-[#0B1F3A] bg-[#F6F8FA]'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="preferredContact"
                          value="call"
                          checked={values.preferredContact === 'call'}
                          onChange={() => handleChange('preferredContact', 'call')}
                          className="accent-[#0B1F3A]"
                        />
                        <span className="text-sm text-[#0B1F3A] font-medium">
                          Discovery Call (Phone / Video)
                        </span>
                      </label>

                      <label
                        className={`flex items-center gap-3 p-3.5 rounded-md border cursor-pointer transition-colors duration-150 ${
                          values.preferredContact === 'email'
                            ? 'border-[#0B1F3A] bg-[#F6F8FA]'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="preferredContact"
                          value="email"
                          checked={values.preferredContact === 'email'}
                          onChange={() => handleChange('preferredContact', 'email')}
                          className="accent-[#0B1F3A]"
                        />
                        <span className="text-sm text-[#0B1F3A] font-medium">
                          Email Correspondence First
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#122B4E] disabled:opacity-60 rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                    >
                      {isSubmitting ? 'Submitting Request...' : 'Request a Consultation'}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Expectations & Direct Contact Details */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="p-7 bg-[#0B1F3A] text-white rounded-lg space-y-5">
                <h2 className="font-display text-xl font-semibold text-white">
                  What to Expect From a Discovery Call
                </h2>
                <ul className="space-y-4 text-sm text-slate-300 leading-relaxed">
                  <li className="space-y-1">
                    <div className="font-semibold text-white">
                      01 · Clarify Your Management Questions
                    </div>
                    <p>
                      We discuss where customer retention, satisfaction, or expectations feel unclear to leadership.
                    </p>
                  </li>
                  <li className="space-y-1">
                    <div className="font-semibold text-white">
                      02 · Assess Research Fit
                    </div>
                    <p>
                      We outline whether a focused one-time investigation or an ongoing Voice of Customer cadence makes the most sense.
                    </p>
                  </li>
                  <li className="space-y-1">
                    <div className="font-semibold text-white">
                      03 · Define Practical Scope
                    </div>
                    <p>
                      You receive a clear outline of recommended methods, customer touchpoints, and expected management deliverables.
                    </p>
                  </li>
                </ul>
              </div>

              <div className="p-7 bg-[#F6F8FA] border border-slate-200 rounded-lg space-y-5">
                <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                  Direct Contact &amp; Coverage
                </h3>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#0F766E] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs text-slate-500">Business Inquiries</div>
                      <a
                        href={`mailto:${SITE_CONFIG.contactEmail}`}
                        className="font-medium text-[#0B1F3A] hover:text-[#0F766E] underline underline-offset-4 decoration-slate-300"
                      >
                        {SITE_CONFIG.contactEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#0F766E] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs text-slate-500">Markets Served</div>
                      <div className="font-medium text-[#0B1F3A]">
                        {SITE_CONFIG.regions}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#0F766E] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs text-slate-500">Response Standard</div>
                      <div className="font-medium text-[#0B1F3A]">
                        {SITE_CONFIG.responseExpectation}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
