import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Globe2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { GLOBAL_OFFICES, PropertyItem } from '../data/estates';
import { submitEnquiry } from '../services/api';

interface ContactSectionProps {
  projects: PropertyItem[];
  preselectedProperty: string;
  onEnquirySubmitted?: () => void;
}

export function ContactSection({
  projects,
  preselectedProperty,
  onEnquirySubmitted,
}: ContactSectionProps) {
  const [officeIdx, setOfficeIdx] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(
    preselectedProperty || projects[0]?.title || 'Chalet Monolith'
  );
  const [viewingMode, setViewingMode] = useState<'in-person' | 'virtual-3d'>(
    'in-person'
  );
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedProperty) {
      setInterest(preselectedProperty);
    }
  }, [preselectedProperty]);

  useEffect(() => {
    if (!interest && projects.length > 0) {
      setInterest(projects[0].title);
    }
  }, [projects, interest]);

  const office = GLOBAL_OFFICES[officeIdx];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const saved = await submitEnquiry({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        propertyInterestedIn: interest,
        viewingMode,
        message: message.trim(),
      });
      setSubmittedRef(saved.referenceCode);
      onEnquirySubmitted?.();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to submit enquiry. Ensure the backend server is running.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#1c1713]/10 bg-[#efe8dc] py-12 sm:py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-60" />

      <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-5">
            <div data-heading-parallax className="space-y-3">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#b68425]" />
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9a6b16]">
                  Private Concierge
                </span>
              </div>
              <h2 className="font-serif-display text-4xl font-medium leading-[1.08] tracking-tight text-[#1c1713] sm:text-5xl">
                Arrange a Private <span className="italic text-[#9a6b16]">Viewing</span>
              </h2>
              <p className="text-base leading-relaxed text-[#574d42]">
                Connect directly with our senior architectural advisors for private
                on-site tours, helicopter transfers, or live 3D virtual walkthroughs.
              </p>
            </div>

            <div
              data-reveal
              className="space-y-4 rounded-2xl border border-[#1c1713]/10 bg-[#fffdf9] p-5 shadow-[0_14px_38px_rgba(28,23,19,0.06)] sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1c1713]/10 pb-3.5">
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9a6b16]">
                  <Globe2 className="h-4 w-4 text-[#b68425]" />
                  <span>Indian Ateliers</span>
                </span>
                <div className="flex items-center gap-1 rounded-full border border-[#1c1713]/10 bg-[#f5efe4] p-1">
                  {GLOBAL_OFFICES.map((item, idx) => (
                    <button
                      key={item.city}
                      type="button"
                      onClick={() => setOfficeIdx(idx)}
                      className={`min-h-[36px] rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                        officeIdx === idx
                          ? 'bg-[#b68425] text-[#fffdf9]'
                          : 'text-[#574d42] hover:text-[#1c1713]'
                      }`}
                    >
                      {item.city}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3.5 pt-1">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7a6d5e]">
                    {office.region}
                  </span>
                  <h3 className="font-serif-display mt-0.5 text-2xl font-medium text-[#1c1713]">
                    Aurelia {office.city}
                  </h3>
                </div>

                <div className="space-y-2.5 text-sm text-[#4f453a]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b68425]" />
                    <span>{office.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#b68425]" />
                    <a
                      href={`tel:${office.phone.replace(/\s+/g, '')}`}
                      className="link-hover min-h-[34px] tabular-nums"
                    >
                      {office.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#b68425]" />
                    <a href={`mailto:${office.email}`} className="link-hover min-h-[34px]">
                      {office.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-[#b68425]" />
                    <span>{office.hours}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Database-Connected Enquiry Form */}
          <div data-reveal className="lg:col-span-7">
            <div className="rounded-2xl border border-[#1c1713]/12 bg-[#fffdf9] p-6 shadow-[0_22px_60px_rgba(28,23,19,0.09)] sm:p-8">
              {submittedRef ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#b68425]/40 bg-[#fbf4e4] text-[#9a6b16]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9a6b16]">
                    Saved to Database · {submittedRef}
                  </span>
                  <h3 className="font-serif-display mt-2 text-3xl font-medium text-[#1c1713]">
                    Your Private Advisor Will Contact You Shortly
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#574d42]">
                    Thank you, <span className="font-semibold text-[#1c1713]">{name}</span>.
                    Your confidential dossier request for{' '}
                    <span className="font-semibold text-[#9a6b16]">{interest}</span> via{' '}
                    <span className="font-medium text-[#1c1713]">
                      {viewingMode === 'in-person'
                        ? 'In-Person Private Tour'
                        : 'Live 3D Architectural Walkthrough'}
                    </span>{' '}
                    has been stored and routed to our {office.city} desk.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="btn-sweep mt-7 min-h-[44px] rounded-full border border-[#b68425]/55 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#9a6b16]"
                  >
                    <span>Submit Another Enquiry</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1c1713]/10 pb-4">
                    <div>
                      <h3 className="font-serif-display text-2xl font-medium text-[#1c1713]">
                        Confidential Dossier &amp; Viewing Request
                      </h3>
                      <p className="mt-0.5 text-xs text-[#6d6153]">
                        Direct response within 2 business hours · Discretion guaranteed
                      </p>
                    </div>
                    <Sparkles className="h-5 w-5 text-[#b68425]" />
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#574d42]">
                      Preferred Experience
                    </span>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setViewingMode('in-person')}
                        className={`min-h-[44px] rounded-xl border px-4 py-2.5 text-left text-xs font-semibold tracking-wide transition-all ${
                          viewingMode === 'in-person'
                            ? 'border-[#b68425] bg-[#fbf4e4] text-[#8e6314]'
                            : 'border-[#1c1713]/12 bg-[#f5efe4] text-[#574d42] hover:border-[#b68425]/45'
                        }`}
                      >
                        In-Person Private Estate Tour
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewingMode('virtual-3d')}
                        className={`min-h-[44px] rounded-xl border px-4 py-2.5 text-left text-xs font-semibold tracking-wide transition-all ${
                          viewingMode === 'virtual-3d'
                            ? 'border-[#b68425] bg-[#fbf4e4] text-[#8e6314]'
                            : 'border-[#1c1713]/12 bg-[#f5efe4] text-[#574d42] hover:border-[#b68425]/45'
                        }`}
                      >
                        Guided 3D Virtual Walkthrough
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#574d42]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Malhotra"
                        className="min-h-[44px] w-full rounded-xl border border-[#1c1713]/15 bg-[#f7f3eb] px-4 py-2.5 text-base text-[#1c1713] placeholder-[#94887a] transition-colors focus:border-[#b68425] focus:bg-[#fffdf9] focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#574d42]"
                      >
                        Private Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="aarav@privateoffice.in"
                        className="min-h-[44px] w-full rounded-xl border border-[#1c1713]/15 bg-[#f7f3eb] px-4 py-2.5 text-base text-[#1c1713] placeholder-[#94887a] transition-colors focus:border-[#b68425] focus:bg-[#fffdf9] focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#574d42]"
                      >
                        Telephone (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98200 00000"
                        className="min-h-[44px] w-full rounded-xl border border-[#1c1713]/15 bg-[#f7f3eb] px-4 py-2.5 text-base text-[#1c1713] placeholder-[#94887a] transition-colors focus:border-[#b68425] focus:bg-[#fffdf9] focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-residence"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#574d42]"
                      >
                        Residence of Interest
                      </label>
                      <select
                        id="contact-residence"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="min-h-[44px] w-full rounded-xl border border-[#1c1713]/15 bg-[#f7f3eb] px-4 py-2.5 text-base text-[#1c1713] transition-colors focus:border-[#b68425] focus:bg-[#fffdf9] focus:outline-none sm:text-sm"
                      >
                        {projects.map((prop) => (
                          <option key={prop.id} value={prop.title}>
                            {prop.title} ({prop.location})
                          </option>
                        ))}
                        <option value="Bespoke Off-Market Mandate">
                          Bespoke Off-Market Mandate
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#574d42]"
                    >
                      Bespoke Requirements
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Preferred viewing dates, helipad arrival, or architectural specifications..."
                      className="w-full resize-none rounded-xl border border-[#1c1713]/15 bg-[#f7f3eb] px-4 py-3 text-base text-[#1c1713] placeholder-[#94887a] transition-colors focus:border-[#b68425] focus:bg-[#fffdf9] focus:outline-none sm:text-sm"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-500/35 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    data-magnetic
                    className="btn-sweep btn-sweep-gold flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[#b68425] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#fffdf9] shadow-[0_12px_30px_rgba(182,132,37,0.28)] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Saving Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Request Confidential Consultation</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
