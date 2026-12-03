import { useEffect, useState } from 'react';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { fetchContact } from '../store/slices/contactSlice';

interface ContactPageProps {
  onOpenResume: () => void;
}

type EngagementType = 'full-time' | 'mvp-sprint' | 'advisory';

const ENGAGEMENT_OPTIONS: Array<{ id: EngagementType; label: string }> = [
  { id: 'full-time', label: 'Full-Time Staff / IC' },
  { id: 'mvp-sprint', label: 'Mobile MVP Sprint' },
  { id: 'advisory', label: 'Architecture Audit' },
];

export function ContactPage({ onOpenResume }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const CONTACT_EMAIL = 'aadi.kori.6395@gmail.com';
  const [engagement, setEngagement] = useState<EngagementType>('full-time');
  const [scope, setScope] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);


  const dispatch = useAppDispatch();

  const { data: contactData } = useAppSelector(
    (state) => state.contact
  );
  console.log(contactData)

  useEffect(() => {
    dispatch(fetchContact());
  }, [dispatch]);


  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !scope.trim()) return;

    const subject = `Portfolio Inquiry - ${engagement}`;

    const body = `
Name: ${name}
Email: ${email}
Engagement Type: ${engagement}

Message:
${scope}
  `.trim();

    const mailtoUrl =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="flex flex-col w-full">
      <div className="relative w-full max-w-7xl mx-auto px-gutter py-space-xl overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
        <div className="absolute top-1/2 right-10 w-80 h-80 bg-secondary/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>

        {/* Editorial Header Section */}
        <section className="max-w-4xl mb-space-xl">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-surface-container-low shadow-sm mb-space-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="font-code-sm text-code-sm text-secondary tracking-wide uppercase">
              Available for Q2/Q3 Roles
            </span>
            <span className="font-code-sm text-code-sm text-outline">·</span>
            <span className="font-code-sm text-code-sm text-on-surface-variant">
              Response within 24 Hours
            </span>
          </div>
          <h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight font-bold mb-space-md leading-tight">
            {contactData?.title}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
            {contactData?.description}
          </p>
        </section>

        {/* Main Asymmetric 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
          {/* LEFT COLUMN: Direct Inquiry Form (7 Columns) */}
          <div className="lg:col-span-7 bg-surface-container rounded-xl p-space-lg shadow-xl relative">
            <div className="flex items-center justify-between pb-space-md mb-space-md">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">terminal</span>
                <span className="font-headline-md text-headline-md text-on-surface font-semibold">
                  Direct Inquiry
                </span>
              </div>
              <span className="font-code-sm text-code-sm text-outline uppercase tracking-wider">
                Priority Pipeline
              </span>
            </div>

            <form className="space-y-space-md" id="contact-form" onSubmit={handleSubmit}>
              {/* Name & Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                <div className="space-y-1.5">
                  <label
                    className="block font-label-md text-label-md text-on-surface"
                    htmlFor="applicant-name"
                  >
                    Your Name
                  </label>
                  <input
                    id="applicant-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Satya Nadella"
                    className="w-full bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm placeholder:text-outline transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    className="block font-label-md text-label-md text-on-surface"
                    htmlFor="applicant-email"
                  >
                    Your Work Email
                  </label>
                  <input
                    id="applicant-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm placeholder:text-outline transition-all"
                  />
                </div>
              </div>

              {/* Engagement Type Segmented Selector */}
              <div className="space-y-2 pt-1">
                <span className="block font-label-md text-label-md text-on-surface">
                  Engagement Type
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 bg-surface-container-lowest rounded-xl shadow-inner">
                  {ENGAGEMENT_OPTIONS.map((option) => {
                    const selected = engagement === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setEngagement(option.id)}
                        aria-pressed={selected}
                        className={`relative flex items-center justify-center p-2.5 rounded-lg cursor-pointer transition-all duration-150 text-center select-none ${selected
                          ? 'bg-surface-container-high text-on-surface shadow-sm'
                          : 'text-on-surface-variant hover:text-on-surface'
                          }`}
                      >
                        <span className="font-label-sm text-label-sm font-semibold whitespace-nowrap">
                          {option.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Project Scope / Message Area */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    className="block font-label-md text-label-md text-on-surface"
                    htmlFor="project-scope"
                  >
                    Project Scope &amp; Technical Challenges
                  </label>
                  <span className="font-code-sm text-code-sm text-outline">
                    Markdown supported
                  </span>
                </div>
                <textarea
                  id="project-scope"
                  required
                  rows={5}
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  placeholder="Share your timeline, current architecture, team makeup, or technical challenges (e.g. 60fps rendering hurdles in React Native, offline-first sync engine, or Kotlin multiplatform migration)..."
                  className="w-full bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg p-3.5 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm placeholder:text-outline transition-all resize-y min-h-[140px]"
                />
              </div>

              {/* Form Actions & Submission Status */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">

                <button
                  id="submit-btn"
                  type="submit"
                  className={`inline-flex items-center justify-center gap-2 h-10 px-6 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md font-semibold shadow-md hover:bg-primary transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0
                    }`}>
                  <>
                    <span>Open Email</span>
                    <span className="material-symbols-outlined text-[18px]">
                      mail
                    </span>
                  </>
                </button>


                <div className="flex items-center gap-2 text-outline">
                  <span className="material-symbols-outlined text-[16px] text-secondary">lock</span>
                  <span className="font-code-sm text-code-sm">
                    Encrypted · Direct developer inbox
                  </span>
                </div>
              </div>
            </form>
          </div>

          {/* RIGHT COLUMN: Direct Coordinates, Scheduling & Telemetry (5 Columns) */}
          <div className="lg:col-span-5 space-y-space-md">

            {/* Direct Coordinates Bento Card */}
            <div className="bg-surface-container rounded-xl p-space-md shadow-xl space-y-space-md">
              <div className="flex items-center justify-between">
                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">
                  Direct Coordinates
                </h3>
                <span className="font-code-sm text-code-sm text-outline">Noida, India</span>
              </div>

              {/* Email with interactive Copy Button */}
              <div className="p-3 bg-surface-container-low rounded-lg shadow-sm flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="material-symbols-outlined text-outline text-[20px]">
                    alternate_email
                  </span>
                  <div className="min-w-0">
                    <p className="font-code-sm text-code-sm text-outline uppercase tracking-wider text-[11px]">
                      Primary Contact
                    </p>
                    <p className="font-code-md text-code-md text-on-surface font-medium select-all truncate">
                      {CONTACT_EMAIL}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title="Copy to clipboard"
                  aria-label="Copy email address"
                  className="p-2 rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors active:scale-95 shadow-sm shrink-0"
                >
                  <span
                    className={`material-symbols-outlined text-[18px] ${copiedEmail ? 'text-secondary' : ''
                      }`}
                  >
                    {copiedEmail ? 'check' : 'content_copy'}
                  </span>
                </button>
              </div>

              {/* Location & Working Windows */}
              <div className="p-3 bg-surface-container-low rounded-lg shadow-sm flex items-center gap-3">
                <span className="material-symbols-outlined text-outline text-[20px]">public</span>
                <div>
                  <p className="font-code-sm text-code-sm text-outline uppercase tracking-wider text-[11px]">
                    Timezone &amp; Relocation
                  </p>
                  <p className="font-body-md text-body-md text-on-surface">
                    Noida, India · Remote Friendly (GMT-5:30 / Flexible)
                  </p>
                </div>
              </div>

              {/* Public Profiles & Code Identity */}
              <div className="pt-1">
                <p className="font-code-sm text-code-sm text-outline uppercase tracking-wider mb-2 text-[11px]">
                  Verified Developer Profiles
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <a
                    href="https://github.com/aditya-kumar96"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 p-2 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface text-center transition-colors shadow-sm"
                  >
                    <span className="font-label-sm text-label-sm font-semibold">GitHub</span>
                    <span className="material-symbols-outlined text-[14px] text-outline">
                      north_east
                    </span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/adityakumar-react-native/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 p-2 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface text-center transition-colors shadow-sm"
                  >
                    <span className="font-label-sm text-label-sm font-semibold">LinkedIn</span>
                    <span className="material-symbols-outlined text-[14px] text-outline">
                      north_east
                    </span>
                  </a>
                  {/* <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 p-2 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface text-center transition-colors shadow-sm"
                  >
                    <span className="font-label-sm text-label-sm font-semibold">X / Twitter</span>
                    <span className="material-symbols-outlined text-[14px] text-outline">
                      north_east
                    </span>
                  </a> */}
                </div>
              </div>

              {/* Download Resume Strip */}
              <button
                type="button"
                onClick={onOpenResume}
                className="w-full text-left flex items-center justify-between p-3 rounded-lg bg-surface-container-high hover:bg-surface-variant transition-colors shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    description
                  </span>
                  <div>
                    <p className="font-label-md text-label-md text-on-surface font-semibold leading-tight">
                      Curriculum Vitae
                    </p>
                    <p className="font-code-sm text-code-sm text-outline">
                      PDF · 428 KB · Updated This Month
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                  download
                </span>
              </button>


            </div>
          </div>
        </div>


      </div>
    </div>
  );
}
