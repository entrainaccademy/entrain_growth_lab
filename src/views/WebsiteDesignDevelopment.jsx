import React, { useState } from 'react';
import { MeshGradient } from '@paper-design/shaders-react';
import {
  CheckCircle2, Clock, Code2, CreditCard, Gauge, Headset, Layers, Loader2, PenTool, Repeat,
  Rocket, Search, Send, ShieldCheck, ShoppingCart, Wrench, Globe,
} from 'lucide-react';
import Button from '../components/Button';
import Faq from '../sections/Faq';
import { websiteDevFaqs } from '../data/websiteDevFaq';
import { submitLead } from '../lib/submitLead';

const WHATSAPP = 'https://wa.me/919995103013?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20website';

const eyebrow = 'text-xs font-mono font-bold tracking-widest text-[#4355A5] uppercase block mb-3';
const h2 = 'font-display text-3xl sm:text-5xl font-extrabold text-[#101827] tracking-tight leading-[1.08]';
const lead = 'text-neutral-600 text-base sm:text-lg leading-relaxed font-light max-w-3xl';
const section = 'px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto';
const input = 'w-full px-4 py-3 rounded-2xl bg-[#F3F1EE]/80 border border-neutral-200/90 text-sm text-[#101827] placeholder-neutral-400 focus:bg-white focus:outline-none focus:border-[#4355A5] focus:ring-2 focus:ring-[#4355A5]/20 transition-all';
const label = 'block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-700 mb-1.5';

const heroPoints = [
  'Transparent pricing, published up front — not "contact us for a quote"',
  'Real timelines we commit to, not an open-ended "it depends"',
  'You own the domain, hosting and code, with no vendor lock-in',
  'Support that continues after launch, not a one-time handoff',
];

const promises = [
  { icon: CreditCard, title: 'Transparent pricing', text: 'Real starting prices, published up front' },
  { icon: Clock, title: 'Real timelines', text: '1 week average to launch, not guesswork' },
  { icon: ShieldCheck, title: 'You own everything', text: 'Domain, hosting & code in your name' },
  { icon: Headset, title: 'Support after launch', text: "This isn't a one-time handoff" },
];

const services = [
  { icon: Globe, tag: 'Core', title: 'Website Design & Development', text: 'Custom-designed business websites built for speed, mobile responsiveness, and search visibility from day one.', color: '#4355A5' },
  { icon: ShoppingCart, tag: 'Store', title: 'E-Commerce Development', text: 'Online stores built on Shopify or WooCommerce with secure checkout, inventory, and payment gateway integration.', color: '#2596BE' },
  { icon: Layers, tag: 'App', title: 'Web Application Development', text: 'Custom web apps and client portals for businesses that need more than a standard website can offer.', color: '#7E91F2' },
  { icon: Wrench, tag: 'CMS', title: 'WordPress & CMS Websites', text: 'Easy-to-manage websites built on WordPress, so your team can update content without calling a developer.', color: '#D97706' },
  { icon: Repeat, tag: 'Rebuild', title: 'Website Redesign & Migration', text: 'Rebuild an outdated site, migrate to a new platform, or modernize your design without losing your SEO rankings.', color: '#DB2777' },
  { icon: Gauge, tag: 'Care', title: 'Maintenance & Support', text: 'Ongoing updates, security patches, and support plans so your website keeps running smoothly after launch.', color: '#16A34A' },
];

const whyPoints = [
  { title: 'Pricing You Can See Before You Ask', text: 'Real starting prices, not "contact us for a quote" — so you can budget before the first call.' },
  { title: 'Timelines We Actually Commit To', text: 'A standard business website ships in as little as 1 week, not an open-ended "it depends."' },
  { title: 'You Own the Code, Domain & Hosting', text: 'Everything is registered in your name — no vendor lock-in if you ever want to switch.' },
  { title: 'Built SEO-Ready From Day One', text: 'Clean code, fast load times, and proper on-page structure — not bolted on after launch.' },
  { title: 'One Point of Contact, Start to Finish', text: 'A dedicated project lead instead of being passed between departments.' },
];

const steps = [
  { icon: Search, title: 'Discovery', text: 'Understand your goals, audience & competitors.', color: '#2596BE' },
  { icon: PenTool, title: 'Design', text: 'Wireframes & visual design, reviewed with you.', color: '#4355A5' },
  { icon: Code2, title: 'Development', text: 'Built, tested across devices & browsers.', color: '#D97706' },
  { icon: Rocket, title: 'Launch', text: 'Go live with domain, hosting & SSL set up.', color: '#7E91F2' },
  { icon: Headset, title: 'Support', text: 'Ongoing updates & maintenance after launch.', color: '#16A34A' },
];

const pricing = [
  {
    title: 'Starter Website',
    price: '₹4,999 onwards',
    note: 'Best for small businesses & portfolios',
    items: ['Up to 5 pages', 'Mobile-responsive design', 'Basic on-page SEO setup', 'Contact form integration', '1 week delivery'],
    featured: false,
  },
  {
    title: 'Business Website',
    price: '₹14,999 onwards',
    note: 'Best for growing businesses',
    items: ['Up to 10 pages, custom design', 'CMS so you can edit content yourself', 'Advanced SEO & speed optimization', 'Analytics & tracking setup', '1-2 weeks delivery'],
    featured: true,
  },
  {
    title: 'E-Commerce / Web App',
    price: '₹30,000 onwards',
    note: 'Online stores & custom applications',
    items: ['Product catalog & secure checkout', 'Payment gateway integration', 'Custom features & integrations', 'Admin dashboard', 'Timeline scoped per project'],
    featured: false,
  },
];

const proof = [
  { stat: '13+', label: 'Websites Delivered' },
  { stat: '5+', label: 'Years in Business' },
  { stat: '1 Week', label: 'Avg. to Launch' },
  { stat: '13+', label: 'Happy Clients' },
];

/* ---------- Quote form (posts to /api/leads) ---------- */
function QuoteForm({ id, tone = 'light' }) {
  const [data, setData] = useState({ name: '', phone: '', projectType: 'Business Website', message: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const change = (e) => setData((d) => ({ ...d, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!data.name.trim() || data.phone.replace(/\D/g, '').length < 10) {
      setError('Please enter your name and a valid 10-digit phone number.');
      return;
    }
    setError('');
    setBusy(true);
    try {
      await submitLead({
        name: data.name,
        phone: data.phone,
        service: 'Website Design & Development',
        message: `Project type: ${data.projectType}.${data.message ? ` ${data.message}` : ''}`,
        source: 'Website design & development landing page',
      });
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div id={id} className={`scroll-mt-28 rounded-3xl bg-white text-[#101827] p-6 sm:p-8 shadow-2xl ${tone === 'dark' ? 'border border-white/20' : 'border border-neutral-200/90'}`}>
      {done ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-[#4355A5]/10 border border-[#4355A5]/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-9 h-9 text-[#4355A5]" />
          </div>
          <h3 className="font-display text-2xl font-extrabold mb-2">Quote request received!</h3>
          <p className="text-sm text-neutral-600 font-light leading-relaxed">
            Thank you. Our team will review your project and reply within 1 business day.
          </p>
        </div>
      ) : (
        <>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">Get a free quote</h2>
          <p className="text-neutral-600 text-sm font-light leading-relaxed mb-5">
            Tell us about your project and we'll send a clear quote with real pricing and a timeline.
          </p>
          <form onSubmit={submit} noValidate className="space-y-4">
            <div>
              <label className={label} htmlFor={`${id}-name`}>Your name *</label>
              <input id={`${id}-name`} name="name" value={data.name} onChange={change} autoComplete="name" placeholder="Your full name" className={input} />
            </div>
            <div>
              <label className={label} htmlFor={`${id}-phone`}>WhatsApp / phone *</label>
              <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" value={data.phone} onChange={change} autoComplete="tel" placeholder="+91 98765 43210" className={input} />
            </div>
            <div>
              <label className={label} htmlFor={`${id}-type`}>Project type</label>
              <select id={`${id}-type`} name="projectType" value={data.projectType} onChange={change} className={input}>
                <option>Starter Website</option>
                <option>Business Website</option>
                <option>E-Commerce / Web App</option>
                <option>Website Redesign</option>
                <option>Not sure yet</option>
              </select>
            </div>
            <div>
              <label className={label} htmlFor={`${id}-msg`}>Tell us about your project</label>
              <textarea id={`${id}-msg`} name="message" value={data.message} onChange={change} rows={3} placeholder="What does your business do, and what do you need?" className={input} />
            </div>
            {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full py-4 px-8 rounded-full bg-[#4355A5] text-white font-bold text-sm hover:bg-[#34448F] active:scale-[0.99] transition-all shadow-md shadow-[#4355A5]/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {busy ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : <><Send className="w-4 h-4" /> Get my free quote</>}
            </button>
          </form>
        </>
      )}
    </div>
  );
}

export default function WebsiteDesignDevelopment({ onOpenConsultation }) {
  return (
    <main className="bg-[#F3F1EE] text-[#101827] font-sans overflow-x-hidden">
      {/* ================= HERO ================= */}
      <section className="relative bg-[#F3F1EE] text-[#101827] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <MeshGradient
            className="h-full w-full"
            colors={['#F3F1EE', '#4355A5', '#2596BE', '#7E91F2', '#F3F1EE']}
            speed={0.2}
            distortion={0.85}
            swirl={0.7}
            grainMixer={0.08}
            grainOverlay={0.04}
            minPixelRatio={1}
            maxPixelCount={1920 * 1080}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F3F1EE] via-[#F3F1EE]/85 to-[#F3F1EE]/10" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-16 sm:pb-24">
          <h1 className={eyebrow}>Web Development Company in Kerala</h1>
          <p className="font-display text-[clamp(2.6rem,5.6vw,5rem)] font-semibold tracking-[-0.05em] leading-[1.02] max-w-4xl text-[#101827]">
            Websites Built to Convert — Not Just Look Good
          </p>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-[#101827]/65 leading-relaxed">
            We design and build fast, mobile-ready websites, online stores, and web applications for businesses — with transparent pricing, realistic timelines, and support that continues after launch.
          </p>
          <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3 max-w-3xl">
            {heroPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#101827]">
                <CheckCircle2 className="w-5 h-5 text-[#4355A5] shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <Button variant="primary" size="lg" href="#quote">Get a Free Quote</Button>
            <Button variant="secondary" size="lg" href="#pricing">See Pricing</Button>
          </div>
        </div>
      </section>

      {/* ================= PROMISE STRIP ================= */}
      <section className="bg-white border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {promises.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-2xl bg-[#4355A5]/10 text-[#4355A5] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </span>
              <div>
                <p className="font-display font-bold text-sm sm:text-base leading-tight">{title}</p>
                <p className="text-xs sm:text-sm text-neutral-500 font-light mt-0.5">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section id="services" className={`${section} py-16 sm:py-24`}>
        <span className="inline-block bg-[#4355A5]/10 text-[#34448F] text-xs font-bold tracking-wide px-4 py-1.5 rounded-full mb-6">
          What we build
        </span>
        <h2 className={`${h2} max-w-2xl`}>Web development services in Kerala</h2>
        <p className={`${lead} mt-5`}>
          Whatever stage your business is at, we build the right kind of website for it — not a one-size-fits-all template.
        </p>

        <div className="relative mt-16 max-w-3xl mx-auto">
          <div className="hidden sm:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px border-l-2 border-dashed border-neutral-300" aria-hidden="true" />
          <div className="relative flex flex-col gap-8 sm:gap-10">
            {services.map(({ icon: Icon, tag, title, text, color }, idx) => (
              <div key={title} className={`w-full sm:w-[22rem] ${idx % 2 === 0 ? 'sm:self-start' : 'sm:self-end'}`}>
                <div
                  className="relative rounded-3xl p-5 pl-16 sm:pl-20 border"
                  style={{ backgroundColor: `${color}0D`, borderColor: `${color}30` }}
                >
                  <span
                    className="absolute left-3 top-3 bottom-3 w-9 sm:w-10 rounded-full flex items-center justify-center text-white text-[10px] font-bold tracking-wider [writing-mode:vertical-rl] rotate-180"
                    style={{ backgroundColor: '#101827' }}
                  >
                    {tag}
                  </span>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${color}22`, color }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#101827] leading-snug">
                      <span className="text-neutral-400 mr-1">{String(idx + 1).padStart(2, '0')}</span>{title}
                    </h3>
                  </div>
                  <p className="text-sm text-neutral-600 font-light leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="relative bg-[#F3F1EE] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none hidden sm:block" aria-hidden="true">
          <div className="absolute left-[7%] top-0 bottom-0 w-px bg-[#101827]/15" />
          <div className="absolute right-[7%] top-0 bottom-0 w-px bg-[#101827]/15" />
          <div className="absolute top-[12%] left-0 right-0 h-px bg-[#101827]/15" />
          <div className="absolute bottom-[10%] left-0 right-0 h-px bg-[#101827]/15" />
        </div>

        <div className="hidden lg:block absolute top-[14%] bottom-[12%] right-[3%] w-px bg-[#101827]/15" aria-hidden="true" />
        <span
          className="hidden lg:block absolute right-[2.2%] top-1/2 -translate-y-1/2 text-[11px] font-mono font-bold tracking-[0.25em] text-[#101827]/50 uppercase [writing-mode:vertical-rl]"
        >
          www.entraingrowthpartners.com
        </span>

        <div className={`${section} relative py-20 sm:py-28`}>
          <div className="sm:pl-[7%] sm:pr-[14%] mb-8 sm:mb-10">
            <span className="font-display text-3xl sm:text-5xl font-extrabold text-[#101827] tracking-tight">
              Why Choose Us
            </span>
          </div>
          <div className="h-px bg-[#101827]/25 w-full mb-14 sm:mb-20" />

          <div className="sm:pl-[7%] sm:pr-[14%]">
            <h2 className="font-display text-5xl sm:text-7xl font-extrabold text-[#101827] tracking-tight leading-[0.95]">
              Built&nbsp;different.
            </h2>
            <p className="mt-5 text-lg sm:text-xl text-neutral-500 font-light">
              So what makes us different?
            </p>

            <div className="mt-14 sm:mt-16">
              {whyPoints.map((point, idx) => (
                <div
                  key={point.title}
                  className={`flex items-start gap-4 sm:gap-6 py-6 sm:py-7 ${idx !== 0 ? 'border-t border-[#101827]/10' : ''}`}
                >
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#101827] shrink-0" />
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-extrabold uppercase tracking-wide text-[#101827]">
                      {point.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                      {point.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-14 sm:mt-16">
              <Button variant="primary" size="md" href="#quote">Book a web consultation</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section id="process" className="bg-white">
        <div className={`${section} py-12 sm:py-16`}>
          <div className="mb-8 sm:mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#101827] tracking-tight">How does it work?</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="rounded-2xl bg-[#F3F1EE] p-5 flex flex-col">
                  <span
                    className="w-9 h-9 rounded-full border-2 bg-white flex items-center justify-center mb-4"
                    style={{ borderColor: `${step.color}66`, color: step.color }}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <h3 className="font-display text-base font-bold text-[#101827] leading-snug mb-1.5">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-neutral-500 font-light leading-relaxed">{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section id="pricing" className="relative overflow-hidden bg-[#101827]">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-[#4355A5] opacity-50 blur-3xl" />
          <div className="absolute top-1/2 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#2596BE] opacity-40 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 w-80 h-80 rounded-full bg-[#7E91F2] opacity-30 blur-3xl" />
        </div>

        <div className={`${section} relative py-16 sm:py-24`}>
          <span className="text-xs font-mono font-bold tracking-widest text-[#9DB0FF] uppercase block mb-3">Pricing</span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08] max-w-3xl">Website packages & starting prices</h2>
          <p className="mt-5 text-base sm:text-lg text-white/70 font-light leading-relaxed max-w-3xl">
            Every project is scoped individually, but here's what most businesses can expect to budget for.
          </p>
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {pricing.map((plan) => (
              <div
                key={plan.title}
                className={`relative rounded-3xl p-8 flex flex-col backdrop-blur-xl bg-white/10 border ${plan.featured ? 'border-white/40 shadow-2xl' : 'border-white/15 shadow-lg'}`}
              >
                <h3 className="font-display text-xl font-bold mb-1 text-white">{plan.title}</h3>
                <div className="font-display font-extrabold text-3xl text-white mb-1">{plan.price}</div>
                <div className="text-xs text-white/60 mb-6">{plan.note}</div>
                <ul className="space-y-2.5 mb-7 flex-grow">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/80 border-b border-dashed border-white/15 pb-2.5 last:border-none last:pb-0">
                      <CheckCircle2 className="w-4 h-4 text-[#9DB0FF] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button variant={plan.featured ? 'white' : 'outline'} size="md" href="#quote" className="w-full justify-center">
                  Get This Quote
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROOF ================= */}
      <section className="bg-white">
        <div className={`${section} py-16 sm:py-24`}>
          <span className={eyebrow}>Proof</span>
          <h2 className={h2}>Results from real projects</h2>
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {proof.map(({ stat, label: l }) => (
              <div key={l} className="rounded-3xl bg-[#F3F1EE] border border-neutral-200/90 p-6 sm:p-8">
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#34448F]">{stat}</div>
                <div className="text-xs sm:text-sm text-neutral-500 font-medium mt-2">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <Faq
        faqs={websiteDevFaqs}
        heading="Website design & development: your questions answered."
        intro="Straight answers on pricing, timelines, ownership and what you can expect from us."
      />

      {/* ================= FINAL CTA + FORM ================= */}
      <section className="relative bg-[#4355A5] text-white overflow-hidden">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none" aria-hidden="true" />
        <div className={`${section} relative py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}>
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">Ready to build a website that actually converts?</h2>
            <p className="mt-5 text-base sm:text-lg text-white/80 font-light max-w-xl">
              Tell us about your project and get a clear quote with real pricing and timelines — no vague promises.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button variant="white" size="lg" href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp us now</Button>
              <Button variant="outline" size="lg" showArrow={false}>
                Call +91 99951 03013
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <QuoteForm id="quote" tone="dark" />
          </div>
        </div>
      </section>
    </main>
  );
}
