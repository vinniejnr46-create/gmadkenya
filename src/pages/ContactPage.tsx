import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { COMMUNITY_PROJECTS } from '../data/gmadData';

interface ContactPageProps {
  preselectedProject?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactPage({ preselectedProject = '' }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(preselectedProject ? 'Volunteer for a Project' : 'Volunteer');
  const [projectInterest, setProjectInterest] = useState(preselectedProject);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProject) {
      setTopic('Volunteer for a Project');
      setProjectInterest(preselectedProject);
    }
  }, [preselectedProject]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please include a short note (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setTopic('Volunteer');
    setProjectInterest('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="bg-[#fafaf8] text-[#07130d] min-h-[75vh]">
      {/* Page Header */}
      <section className="bg-white border-b border-[#07130d]/10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl space-y-3">
          <p className="text-xs font-semibold text-[#07130d]/60">
            Contact & Volunteer Sign-Up
          </p>
          <h1
            className="font-display font-extrabold tracking-tight text-[#07130d]"
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 3.25rem)',
              textWrap: 'balance',
            }}
          >
            Get in Touch With GMAD
          </h1>
          <p className="text-base text-[#07130d]/75 leading-relaxed">
            Ready to join a weekend work crew, propose a neighborhood project, or partner with one
            of our chapters? Send us a note and a chapter coordinator will follow up within two
            business days.
          </p>
        </div>
      </section>

      {/* Main 2-Column Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-lg border border-[#07130d]/10 p-7 space-y-5">
            <h2 className="font-display text-lg font-bold text-[#07130d]">
              GMAD Central Hub
            </h2>

            <div className="space-y-4 text-sm text-[#07130d]/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#07130d] mt-0.5 shrink-0" />
                <div>
                  <div className="font-semibold text-[#07130d]">210 Market Avenue, Suite 300</div>
                  <div className="text-[#07130d]/65">Central District · Open Tue–Sat, 9 AM – 5 PM</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#07130d] mt-0.5 shrink-0" />
                <div>
                  <div className="font-semibold text-[#07130d]">hello@gmadcommunity.org</div>
                  <div className="text-[#07130d]/65">General inquiries & chapter partnerships</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#07130d] mt-0.5 shrink-0" />
                <div>
                  <div className="font-semibold text-[#07130d] tabular-nums">(555) 234-8910</div>
                  <div className="text-[#07130d]/65">Volunteer coordination desk</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#07130d] text-white rounded-lg p-7 space-y-3">
            <h3 className="font-display text-base font-bold text-[#f3cb09]">
              Local Chapter Desks
            </h3>
            <p className="text-sm text-white/80 leading-relaxed">
              We operate weekly tool libraries and volunteer check-ins across Eastside, Harbor Ward,
              Westgate Corridor, and Oakridge Commons.
            </p>
            <div className="pt-2 text-xs text-white/65">
              Walk-in orientations held every 2nd Saturday at 9:30 AM.
            </div>
          </div>
        </div>

        {/* Right Validated Contact Form */}
        <div className="lg:col-span-7 bg-white rounded-lg border border-[#07130d]/10 p-7 sm:p-9">
          {submitted ? (
            <div className="py-8 space-y-5">
              <div className="w-12 h-12 rounded-lg bg-[#f3cb09]/25 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-[#07130d]" />
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-bold text-[#07130d]">
                  Thank You, {name}
                </h2>
                <p className="text-sm sm:text-base text-[#07130d]/75 leading-relaxed">
                  Your message regarding <span className="font-semibold text-[#07130d]">{topic}</span>
                  {projectInterest ? ` (${projectInterest})` : ''} has been logged with our
                  coordinator team. We will reply to <span className="font-semibold">{email}</span>{' '}
                  within 48 hours.
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 text-xs font-semibold bg-[#07130d] text-white rounded-md hover:bg-[#07130d]/90 transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-bold text-[#07130d]">
                  Send Us a Message
                </h2>
                <p className="text-xs text-[#07130d]/60">
                  Fields marked with * are required.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#07130d]">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Taylor"
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#fafaf8] border rounded-md focus:outline-none focus:ring-2 focus:ring-[#f3cb09] ${
                      errors.name ? 'border-red-600' : 'border-[#07130d]/20'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-700 font-medium">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#07130d]">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@example.org"
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#fafaf8] border rounded-md focus:outline-none focus:ring-2 focus:ring-[#f3cb09] ${
                      errors.email ? 'border-red-600' : 'border-[#07130d]/20'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700 font-medium">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#07130d]">
                    Phone (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 019-2834"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#fafaf8] border border-[#07130d]/20 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f3cb09]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#07130d]">
                    How Would You Like to Connect?
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#fafaf8] border border-[#07130d]/20 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f3cb09]"
                  >
                    <option value="Volunteer">Volunteer With GMAD</option>
                    <option value="Volunteer for a Project">Volunteer for a Specific Project</option>
                    <option value="Community Partnership">Community Partnership</option>
                    <option value="Start a Chapter">Start a Local Chapter</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-project" className="block text-xs font-semibold text-[#07130d]">
                  Project of Interest (Optional)
                </label>
                <select
                  id="contact-project"
                  value={projectInterest}
                  onChange={(e) => setProjectInterest(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#fafaf8] border border-[#07130d]/20 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f3cb09]"
                >
                  <option value="">Any active neighborhood project</option>
                  {COMMUNITY_PROJECTS.map((project) => (
                    <option key={project.id} value={project.title}>
                      {project.title} ({project.district})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#07130d]">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your availability, skills, or question..."
                  className={`w-full px-3.5 py-2.5 text-sm bg-[#fafaf8] border rounded-md focus:outline-none focus:ring-2 focus:ring-[#f3cb09] resize-y ${
                    errors.message ? 'border-red-600' : 'border-[#07130d]/20'
                  }`}
                />
                {errors.message && (
                  <p className="text-xs text-red-700 font-medium">{errors.message}</p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3 text-sm font-semibold bg-[#f3cb09] text-[#07130d] rounded-md hover:bg-[#e0bb07] active:scale-[0.99] transition-all cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
