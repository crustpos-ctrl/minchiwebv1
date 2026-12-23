import { Link } from 'react-router-dom';
import { ArrowRight, Clock, BarChart2, FileText, Users, ShieldCheck, Sparkles, ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const clientLogos = [
  'A2','Aliment','Baboo Ocean','Breathe Collections','Cactus','COCO Kitchen',
  'Cozy Corner','Crave','Crust','Dream Cabana','Smoke Kitchen','Hakuna Matata',
  'HASHI Japanese','Heimat Hugs','K Plus Food','Kabala Sunset','Kabalana Surf Hostel',
  'Kisa','KOBA Lounge','Lamana','Ling','Malu','Mellow','Mermaids Kitchen',
  'Roaming Retreat','Rollingpin','Shans Star','Tap Bar','Tapioca',
  'The Bus Stop','The Cinnamon Trail','The Garlic','The Roost','Townhouse','Unsung','Zupiri',
];

const outcomes = [
  { icon: Clock, label: 'Save time', body: 'Reduce daily effort and admin that eats your hours.' },
  { icon: BarChart2, label: 'Clearer view', body: 'Know how your business is performing at a glance.' },
  { icon: FileText, label: 'Organised records', body: 'Documents and data structured and always ready.' },
  { icon: Users, label: 'Aligned team', body: 'Your people work from the same reliable information.' },
  { icon: ShieldCheck, label: 'Stay compliant', body: 'Ready for tax, VAT, EPF/ETF and professional reviews.' },
  { icon: Sparkles, label: 'AI decisions', body: 'Ask Minchi. Get answers from your own business data.' },
];

export default function Home() {
  return (
    <>
      <Seo
        title="MinchiHQ | Business. Refreshed."
        description="MinchiHQ brings your business information, documents and daily operations into one simple place — so you can stay informed, in control and supported, wherever you are."
        path="/"
        structuredData={[
          ...baseSchemas(),
          webPageSchema('MinchiHQ | Business. Refreshed.', '/', 'MinchiHQ brings your business information, documents and daily operations into one simple place.'),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />

      {/* ═══════════════════════════════════════════════
          HERO — dark, full-height, typographic
      ═══════════════════════════════════════════════ */}
      <section className="relative min-h-screen bg-navy-800 flex flex-col justify-end overflow-hidden">
        {/* Background photo with strong dark overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/4835776/pexels-photo-4835776.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt=""
            aria-hidden
            className="h-full w-full object-cover object-center scale-105"
            style={{ filter: 'saturate(1.1)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/75 to-navy-900/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/60 to-transparent" />
        </div>

        {/* Top badge */}
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 pt-32">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-navy-300">
              <span className="h-px w-6 bg-brand-orange" />
              Business. Refreshed.
            </span>
          </Reveal>
        </div>

        {/* Main headline at bottom */}
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 pb-16 lg:pb-24 mt-auto">
          <div className="max-w-4xl">
            <Reveal delay={1}>
              <h1 className="font-display font-bold leading-[0.92] tracking-tightest text-white"
                style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)' }}>
                You built<br />a business.
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <h2 className="font-display font-bold leading-[0.92] tracking-tightest text-brand-orange mt-1"
                style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)' }}>
                You shouldn't<br />carry it all.
              </h2>
            </Reveal>
          </div>

          <Reveal delay={3}>
            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-navy-800 transition-all duration-300 hover:bg-brand-yellow hover:gap-3"
              >
                Let's Talk
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors duration-300 hover:text-white"
              >
                Explore Solutions
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Bottom scroll indicator */}
        <div className="relative pb-8 flex justify-center">
          <div className="flex flex-col items-center gap-1.5 opacity-40">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white">Scroll</span>
            <span className="h-6 w-px bg-white animate-pulse" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          MARQUEE — client names
      ═══════════════════════════════════════════════ */}
      <div className="bg-navy-900 py-5 overflow-hidden border-t border-white/5">
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-navy-900 to-transparent" aria-hidden />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-navy-900 to-transparent" aria-hidden />
          <div className="marquee w-max items-center gap-10 pr-10">
            {[...clientLogos, ...clientLogos].map((name, i) => (
              <span key={`${name}-${i}`} className="flex shrink-0 items-center gap-2.5 text-sm font-semibold text-white/25 whitespace-nowrap tracking-wide">
                <span className="h-1 w-1 rounded-full bg-brand-orange/50" aria-hidden />
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          STATEMENT BREAK — white, centered, editorial
      ═══════════════════════════════════════════════ */}
      <section className="py-24 lg:py-36 bg-white">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-navy-400 mb-10">The Reality</span>
          </Reveal>
          <Reveal delay={1}>
            <p className="font-display font-bold leading-[1.0] tracking-tightest text-navy-800"
              style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>
              You imagined the possibilities.
              <br />
              <span className="text-navy-300">But somewhere along the way,</span>
              <br />
              the business began asking for{' '}
              <span className="italic text-brand-orange">more.</span>
            </p>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-14 mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
              {['More decisions.', 'More responsibilities.', 'More questions.', 'More things to check.'].map((item) => (
                <div key={item} className="rounded-2xl border border-navy-100 bg-navy-50/50 px-4 py-5 text-sm font-semibold text-navy-700 text-center leading-snug">
                  {item}
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={3}>
            <p className="mt-14 text-xl text-navy-500 max-w-2xl mx-auto leading-relaxed">
              A successful business should create{' '}
              <strong className="text-navy-800 font-semibold">possibilities for your life,</strong>{' '}
              not consume all of it.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          BENTO SPLIT — dark left / image right
      ═══════════════════════════════════════════════ */}
      <section className="bg-navy-50/40 py-6 px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-6 items-stretch">
            {/* Dark card */}
            <Reveal delay={1}>
              <div className="relative rounded-[2rem] bg-navy-800 overflow-hidden p-10 lg:p-14 flex flex-col justify-between min-h-[480px]">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 10% 90%, #FF5C1A 0%, transparent 50%), radial-gradient(circle at 90% 10%, #FFCB01 0%, transparent 55%)' }} aria-hidden />
                <div className="relative">
                  <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-navy-300 mb-8">The Solution</span>
                  <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-white">
                    Your business<br />headquarters,
                  </h2>
                  <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-brand-orange">
                    in your pocket.
                  </h2>
                  <p className="mt-6 text-navy-300 text-base leading-relaxed max-w-sm">
                    MinchiHQ brings your business information, documents and daily operations into one simple place — wherever you are.
                  </p>
                </div>
                <div className="relative mt-10">
                  {/* Mini product UI */}
                  <div className="rounded-2xl bg-white/8 border border-white/10 backdrop-blur p-5 max-w-xs">
                    <div className="flex items-center gap-2 mb-4">
                      <img src="/Minchi_Logo.png" alt="" className="h-5 w-5 object-contain" aria-hidden />
                      <span className="text-xs font-semibold text-white">MinchiHQ</span>
                      <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        On Track
                      </span>
                    </div>
                    <div className="space-y-2.5">
                      {[
                        { label: 'Capture / Upload', color: 'bg-brand-orange/20 text-brand-orange' },
                        { label: 'Check Insights', color: 'bg-blue-500/20 text-blue-300' },
                        { label: 'Ask Minchi', color: 'bg-brand-yellow/20 text-brand-yellow' },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5">
                          <span className="text-xs text-white/80 font-medium">{item.label}</span>
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${item.color}`}>Active</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Image + caption */}
            <div className="grid grid-rows-2 gap-6">
              <Reveal delay={2}>
                <div className="relative rounded-[2rem] overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/4530524/pexels-photo-4530524.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                    alt="Laptop and coffee on a tropical terrace"
                    className="h-full w-full object-cover min-h-[220px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-white font-semibold text-sm leading-snug">Run your business,<br />even when you're not there.</p>
                  </div>
                </div>
              </Reveal>
              <div className="grid grid-cols-2 gap-6">
                <Reveal delay={3}>
                  <div className="rounded-[2rem] bg-brand-orange/8 border border-brand-orange/15 p-7 flex flex-col justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">Supported by</span>
                    <div>
                      <p className="font-display text-2xl font-bold text-navy-800 mt-6 leading-tight">People &amp;<br />Technology</p>
                      <p className="mt-3 text-xs text-navy-500 leading-relaxed">A dedicated team, smart automation and AI working together.</p>
                    </div>
                  </div>
                </Reveal>
                <Reveal delay={4}>
                  <div className="rounded-[2rem] bg-navy-800 p-7 flex flex-col justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-300">Built for</span>
                    <div>
                      <p className="font-display text-2xl font-bold text-white mt-6 leading-tight">South Coast<br />Sri Lanka</p>
                      <Link to="/serve" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-yellow hover:gap-2.5 transition-all">
                        Who we serve <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          HOW IT WORKS — numbered horizontal steps
      ═══════════════════════════════════════════════ */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
            <div>
              <Reveal>
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-navy-400 mb-5">How It Works</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  A simple flow for<br />
                  <span className="text-brand-orange">your business.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <Link to="/how-it-works" className="group inline-flex items-center gap-2 text-sm font-semibold text-navy-800 border-b border-navy-200 pb-0.5 transition-all hover:border-brand-orange hover:text-brand-orange">
                See the full picture
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="grid lg:grid-cols-3 gap-px bg-navy-100 rounded-3xl overflow-hidden border border-navy-100">
            {[
              {
                n: '01',
                label: 'Bring In',
                body: 'Capture, upload or receive your business records and documents from your team, suppliers and partners.',
                img: 'https://images.pexels.com/photos/37011838/pexels-photo-37011838.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
              },
              {
                n: '02',
                label: 'Organise',
                body: 'MinchiHQ structures, matches and keeps your information in order — accurately, consistently, in the background.',
                img: 'https://images.pexels.com/photos/4530524/pexels-photo-4530524.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
              },
              {
                n: '03',
                label: 'Get Outcomes',
                body: 'Check your accounts, explore insights, ask Minchi and get the clarity you need to run a better business.',
                img: 'https://images.pexels.com/photos/37011838/pexels-photo-37011838.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
              },
            ].map((step, i) => (
              <Reveal key={step.n} delay={(i + 1) as 1 | 2 | 3}>
                <div className="bg-white p-8 lg:p-10 group hover:bg-navy-50/60 transition-colors duration-300">
                  <span className="font-display text-6xl font-bold text-navy-100 select-none block mb-6 transition-colors duration-300 group-hover:text-brand-orange/15">
                    {step.n}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-navy-800 mb-3">{step.label}</h3>
                  <p className="text-navy-500 text-sm leading-relaxed">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FULL-WIDTH QUOTE BREAK
      ═══════════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/5480702/pexels-photo-5480702.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt=""
            aria-hidden
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-navy-900/80" />
        </div>
        <div className="relative mx-auto max-w-5xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <p className="font-display font-bold leading-[1.0] tracking-tightest text-white"
              style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}>
              You built this business<br />
              to create a better life.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-4 font-display font-bold text-brand-orange"
              style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}>
              Not to be busy all the time.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-10 h-px w-24 bg-brand-orange mx-auto" />
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          OUTCOMES — bento grid
      ═══════════════════════════════════════════════ */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-16">
            <Reveal>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-navy-400 mb-5">The Outcome</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="font-display font-bold leading-[1.0] tracking-tightest text-navy-800"
                style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}>
                More time<br />for what<br />
                <span className="text-brand-orange">matters.</span>
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-8 text-lg text-navy-500 leading-relaxed">
                Get your business organised, keep it under control and create space for the things that matter most in your life.
              </p>
            </Reveal>
          </div>

          {/* Bento grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {outcomes.map((item, i) => (
              <Reveal key={item.label} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className={`rounded-3xl p-7 flex flex-col h-full border transition-all duration-300 hover:-translate-y-0.5 ${
                  i === 0
                    ? 'bg-navy-800 border-transparent col-span-2 lg:col-span-1'
                    : 'bg-white border-navy-100 hover:border-brand-orange/20 hover:shadow-[0_16px_40px_-16px_rgba(21,22,42,0.14)]'
                }`}>
                  <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl mb-6 ${
                    i === 0 ? 'bg-white/10' : 'bg-brand-orange/8'
                  }`}>
                    <item.icon className={`h-5 w-5 ${i === 0 ? 'text-brand-yellow' : 'text-brand-orange'}`} />
                  </div>
                  <h3 className={`font-display text-lg font-bold mb-2 ${i === 0 ? 'text-white' : 'text-navy-800'}`}>
                    {item.label}
                  </h3>
                  <p className={`text-sm leading-relaxed ${i === 0 ? 'text-navy-300' : 'text-navy-500'}`}>
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={4}>
            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
              >
                Get Started
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/solutions"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-navy-200 px-8 py-4 text-sm font-semibold text-navy-800 transition-all duration-300 hover:border-navy-300 hover:bg-navy-50 hover:gap-3"
              >
                View All Solutions
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          TESTIMONIAL / CLOSER — warm amber
      ═══════════════════════════════════════════════ */}
      <section className="py-6 px-5 sm:px-8 lg:px-10 pb-24 bg-white">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="relative rounded-[2.5rem] overflow-hidden bg-navy-800 min-h-[400px] flex items-end">
              <img
                src="https://images.pexels.com/photos/36477913/pexels-photo-36477913.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Tropical beachfront resort"
                className="absolute inset-0 h-full w-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/70 to-transparent" />

              <div className="relative p-10 lg:p-16 max-w-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <img src="/Minchi_Logo.png" alt="" className="h-8 w-8 object-contain" aria-hidden />
                  <span className="text-sm font-semibold text-white">MinchiHQ</span>
                  <span className="text-navy-400 text-sm">·</span>
                  <span className="text-sm text-brand-yellow font-semibold">Business. Refreshed.</span>
                </div>
                <blockquote className="font-display text-2xl lg:text-3xl font-bold text-white leading-snug tracking-tight">
                  "MinchiHQ gave us clarity and control without changing the way we run our business."
                </blockquote>
                <p className="mt-5 text-sm font-semibold text-navy-300">Café &amp; Restaurant Owner — Ahangama, Sri Lanka</p>
                <div className="mt-8">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-navy-800 hover:gap-3 backdrop-blur"
                  >
                    Let's Refresh
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
