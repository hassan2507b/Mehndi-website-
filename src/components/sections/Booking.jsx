import { useRef, useState } from 'react';
import { Clock, MapPin, Lock, Info, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import site, { whatsappLink } from '../../data/site.js';
import { serviceOptions } from '../../data/packages.js';
import { validateInquiry, todayISO } from '../../lib/validate.js';
import { submitInquiry } from '../../lib/submitInquiry.js';
import Reveal from '../ui/Reveal.jsx';
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx';

const emptyForm = {
  fullName: '',
  email: '',
  phone: '',
  eventDate: '',
  eventLocation: '',
  guests: '',
  message: '',
  aftercare: true,
  website: '', // honeypot: real people never see/fill this
};

const highlights = [
  { icon: Clock, title: '12-Hour Response Time', text: 'All bridal inquiries receive tailored date confirmations swiftly.' },
  { icon: MapPin, title: 'Atelier Salons', text: 'Mayfair & South Kensington (London) · Available Worldwide' },
  { icon: Lock, title: 'Booking Deposit Policy', text: 'A 30% retainer confirms your ceremonial date in our master ledger.' },
];

const fmtDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

function Field({ id, label, required, error, children, className = '' }) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="flex items-center gap-1.5 text-error font-body-sm text-body-sm">
          <AlertCircle size={14} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

export default function Booking({ service, onServiceChange }) {
  const [form, setForm] = useState(emptyForm);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [sent, setSent] = useState(null);
  const thanksRef = useRef(null);

  const values = { ...form, service };
  const errors = validateInquiry(values);
  const show = (name) => (touched[name] ? errors[name] : undefined);

  const set = (name) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [name]: value }));
  };
  const blur = (name) => () => setTouched((t) => ({ ...t, [name]: true }));
  const inputProps = (name) => ({
    id: name,
    name,
    onBlur: blur(name),
    'aria-invalid': show(name) ? 'true' : 'false',
    'aria-describedby': show(name) ? `${name}-error` : undefined,
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    const keys = Object.keys(errors);
    if (keys.length) {
      setTouched(Object.fromEntries(Object.keys({ ...values }).map((k) => [k, true])));
      document.getElementById(keys[0])?.focus();
      return;
    }
    if (form.website) {
      // bot: pretend everything worked
      setSent(values);
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      const { website, ...payload } = values;
      await submitInquiry({
        ...payload,
        serviceLabel: serviceOptions.find((o) => o.value === service)?.label,
        submittedAt: new Date().toISOString(),
      });
      setSent(values);
      setStatus('sent');
      setTimeout(() => thanksRef.current?.focus(), 50);
    } catch {
      setStatus('error');
    }
  };

  const reset = () => {
    setForm(emptyForm);
    setTouched({});
    setStatus('idle');
    setSent(null);
  };

  const serviceLabel = (v) => serviceOptions.find((o) => o.value === v)?.label ?? '';

  return (
    <section id="consultation-booking" className="py-space-xl lg:py-28 bg-surface-container-low">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5 flex flex-col gap-space-md">
            <span className="eyebrow">Private Concierge</span>
            <h2 className="heading-section">Reserve Your Auspicious Date</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Due to the intricate focus and organic preparation dedicated to each bride, Zareen Henna Atelier
              accepts a strictly limited number of bridal commissions each wedding season.
            </p>

            <div className="bg-surface-container-lowest p-6 rounded-xl border border-secondary/30 shadow-sm flex flex-col gap-4 mt-2">
              {highlights.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed/30 text-secondary flex items-center justify-center shrink-0">
                    <Icon size={19} aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-label-md text-label-md text-primary font-bold uppercase tracking-wider">{title}</h4>
                    <p className="font-body-sm text-body-sm text-outline">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-lg bg-surface-container-high text-on-surface-variant font-body-sm text-body-sm flex items-center gap-3">
              <Info size={20} className="text-secondary shrink-0" aria-hidden="true" />
              <span>Planning a multi-city wedding? Mention your destinations in the message box for custom logistics coordination.</span>
            </div>

            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Prefer to talk? Call{' '}
              <a href={site.phoneHref} className="text-primary font-semibold hover:text-secondary">
                {site.phone}
              </a>{' '}
              or write to{' '}
              <a href={`mailto:${site.email}`} className="text-primary font-semibold hover:text-secondary">
                {site.email}
              </a>
              .
            </p>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="bg-surface-container-lowest p-6 sm:p-8 md:p-10 rounded-2xl border border-secondary/30 shadow-xl">
              {status === 'sent' && sent ? (
                <div className="flex flex-col items-center text-center gap-space-md py-6 animate-zoom-in" aria-live="polite">
                  <div className="w-16 h-16 rounded-full bg-secondary-fixed/40 text-secondary flex items-center justify-center">
                    <CheckCircle2 size={34} aria-hidden="true" />
                  </div>
                  <h3 ref={thanksRef} tabIndex={-1} className="font-serif font-headline-md text-headline-md text-primary outline-none">
                    Thank you, {sent.fullName.trim().split(' ')[0]}.
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                    Our bridal concierge will contact you within 12 hours with availability and your tailored quote.
                  </p>
                  <dl className="w-full max-w-md text-left bg-surface rounded-xl border border-outline-variant/40 divide-y divide-outline-variant/30 font-body-sm text-body-sm">
                    {[
                      ['Service', serviceLabel(sent.service)],
                      ['Date', fmtDate(sent.eventDate)],
                      ['Location', sent.eventLocation],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 px-4 py-3">
                        <dt className="text-outline">{k}</dt>
                        <dd className="text-primary font-semibold text-right">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md pt-2">
                    <a
                      href={whatsappLink(
                        `Hello Zareen Henna Atelier, I'm ${sent.fullName.trim()}. I've just requested a quote for ${serviceLabel(sent.service)} on ${fmtDate(sent.eventDate)} in ${sent.eventLocation}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn flex-1 h-12 px-5 bg-primary text-on-primary hover:bg-primary-container"
                    >
                      <WhatsAppIcon className="w-5 h-5" /> Continue on WhatsApp
                    </a>
                    <button type="button" onClick={reset} className="btn flex-1 h-12 px-5 border border-secondary/50 text-primary hover:bg-secondary-fixed/30">
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form className="flex flex-col gap-6" onSubmit={onSubmit} noValidate>
                  {/* honeypot */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Field id="fullName" label="Full Name" required error={show('fullName')}>
                      <input {...inputProps('fullName')} type="text" autoComplete="name" value={form.fullName} onChange={set('fullName')} placeholder="e.g. Aaliyah Merchant" className="field-input h-12" />
                    </Field>
                    <Field id="email" label="Email Address" required error={show('email')}>
                      <input {...inputProps('email')} type="email" autoComplete="email" value={form.email} onChange={set('email')} placeholder="aaliyah@example.com" className="field-input h-12" />
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Field id="phone" label="Phone / WhatsApp Number" required error={show('phone')}>
                      <input {...inputProps('phone')} type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} placeholder="+44 7700 900123" className="field-input h-12" />
                    </Field>
                    <Field id="eventDate" label="Wedding / Ceremony Date" required error={show('eventDate')}>
                      <input {...inputProps('eventDate')} type="date" min={todayISO()} value={form.eventDate} onChange={set('eventDate')} className="field-input h-12" />
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Field id="eventLocation" label="Event City & Venue" required error={show('eventLocation')}>
                      <input {...inputProps('eventLocation')} type="text" value={form.eventLocation} onChange={set('eventLocation')} placeholder="e.g. London, Grosvenor House" className="field-input h-12" />
                    </Field>
                    <Field id="service" label="Service Preference" required error={show('service')}>
                      <select {...inputProps('service')} value={service} onChange={(e) => onServiceChange(e.target.value)} className="field-input h-12">
                        {serviceOptions.map((o) => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field id="guests" label="Estimated Guests for Henna (If Applicable)" error={show('guests')}>
                    <input {...inputProps('guests')} type="number" min="0" max="500" inputMode="numeric" value={form.guests} onChange={set('guests')} placeholder="e.g. 15 (bridesmaids & close family)" className="field-input h-12" />
                  </Field>

                  <Field id="message" label="Message, Wedding Story or Motif Notes">
                    <textarea id="message" name="message" rows={3} value={form.message} onChange={set('message')} placeholder="Tell us about your wedding events, lehenga colors, custom elements you'd love integrated (e.g. skylines, portraits)..." className="field-input py-3" />
                  </Field>

                  <label className="flex items-start gap-3 cursor-pointer py-1">
                    <input type="checkbox" checked={form.aftercare} onChange={set('aftercare')} className="w-5 h-5 mt-0.5 rounded accent-primary cursor-pointer shrink-0" />
                    <span className="font-body-sm text-body-sm text-on-surface font-medium">
                      I would like the Organic Herbal Aftercare Sealant Balm &amp; Cotton Wrapping Kit included.
                    </span>
                  </label>

                  {status === 'error' && (
                    <p role="alert" className="flex items-center gap-2 text-error font-body-sm text-body-sm bg-error-container/60 rounded p-3">
                      <AlertCircle size={16} aria-hidden="true" />
                      Something went wrong sending your request. Please try again or reach us on WhatsApp.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn w-full h-14 bg-primary text-on-primary hover:bg-primary-container shadow-lg shadow-primary/20"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={20} className="animate-spin" aria-hidden="true" /> <span>Sending&hellip;</span>
                      </>
                    ) : (
                      <>
                        <span>Check Availability &amp; Request Quote</span>
                        <Send size={19} aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p className="text-center font-body-sm text-body-sm text-outline -mt-2">
                    No payment is taken now. We&rsquo;ll reply with availability and a tailored quote.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
