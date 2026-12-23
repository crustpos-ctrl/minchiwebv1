import { Link } from 'react-router-dom';
import { ArrowRight, Clock, BarChart2, FileText, Users, ShieldCheck, Sparkles } from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const outcomes = [
  { icon: Clock, title: 'Save time and reduce daily effort.' },
  { icon: BarChart2, title: 'Have a clearer view of your business.' },
  { icon: FileText, title: 'Keep your records and documents organised.' },
  { icon: Users, title: 'Help your team work more efficiently.' },
  { icon: ShieldCheck, title: 'Stay compliant and ready for what\'s next.' },
  { icon: Sparkles, title: 'Make smarter decisions with AI support.' },
];

const clientLogos = [
  'A2','Aliment','Baboo Ocean','Breathe Collections','Cactus','COCO Kitchen',
  'Cozy Corner','Crave','Crust','Dream Cabana','Smoke Kitchen','Hakuna Matata',
  'HASHI Japanese','Heimat Hugs','K Plus Food','Kabala Sunset','Kabalana Surf Hostel',
  'Kisa','KOBA Lounge','Lamana','Ling','Malu','Mellow','Mermaids Kitchen',
  'Roaming Retreat','Rollingpin','Shans Star','Tap Bar','Tapioca',
  'The Bus Stop','The Cinnamon Trail','The Garlic','The Roost','Townhouse','Unsung','Zupiri',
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
          webPageSchema(
            'MinchiHQ | Business. Refreshed.',
            '/',
            'MinchiHQ brings your business information, documents and daily operations into one simple place — so you can stay informed, in control and supported, wherever you are.'
          ),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />

      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/23696832/pexels-photo-23696832.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt=""
            aria-hidden
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-32 lg:py-44">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-brand-orange mb-8">
                Business. Refreshed.
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tightest text-navy-800">
                You built<br />
                a business.
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <h2 className="mt-3 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tightest text-brand-orange">
                You shouldn't<br />
                carry it all.
              </h2>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-8 h-0.5 w-12 bg-brand-orange" />
              <p className="mt-8 text-xl text-navy-600 leading-relaxed max-w-lg">
                A different way to manage your business — without adding to your workload.
              </p>
            </Reveal>
            <Reveal delay={4}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                >
                  Let's Talk
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/solutions"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-navy-200 px-8 py-4 text-sm font-semibold text-navy-800 transition-all duration-300 hover:border-navy-300 hover:bg-navy-50 hover:gap-3"
                >
                  Explore Solutions
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== REMEMBER WHY YOU STARTED ===== */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <Reveal>
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-navy-400 mb-6">
                  The reality
                </span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="font-display text-5xl lg:text-6xl font-bold leading-[1.0] tracking-tightest text-navy-800">
                  Remember<br />why you<br />started.
                </h2>
                <div className="mt-5 h-0.5 w-10 bg-brand-orange" />
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-8 text-lg text-navy-500 leading-relaxed">
                  Perhaps you wanted to build something of your own. Create a better life for your family, invest in a place you love, or build something meaningful.
                </p>
                <p className="mt-4 text-base text-navy-400 leading-relaxed">
                  But somewhere along the way, the business began asking for more and more of your time.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-10 space-y-4">
                  {[
                    'More decisions to make.',
                    'More responsibilities to carry.',
                    'More questions to answer.',
                    'More things to check.',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <span className="h-5 w-5 rounded-full border border-navy-200 flex items-center justify-center shrink-0">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
                      </span>
                      <span className="text-navy-600 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={4}>
                <div className="mt-12 border-l-4 border-brand-orange pl-6">
                  <p className="text-lg font-semibold text-navy-800 leading-snug">
                    A successful business should create possibilities for your life,{' '}
                    <span className="text-brand-orange">not consume all of it.</span>
                  </p>
                </div>
              </Reveal>
            </div>
            <Reveal delay={2} className="relative">
              <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-[0_40px_80px_-20px_rgba(21,22,42,0.2)]">
                <img
                  src="https://images.pexels.com/photos/5992569/pexels-photo-5992569.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                  alt="Business owner working from beach"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white border border-navy-100 shadow-[0_20px_40px_-15px_rgba(21,22,42,0.2)] p-5 max-w-[220px]">
                <p className="text-sm font-semibold text-navy-800 leading-snug">Your Business.<br />Digital Headquarters.</p>
                <p className="mt-1 text-xs text-navy-400">Wherever you are.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== THE SOLUTION ===== */}
      <section className="py-24 lg:py-32 bg-navy-50/50">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <Reveal delay={1} className="relative order-2 lg:order-1">
              <div className="relative">
                <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-[0_40px_80px_-20px_rgba(21,22,42,0.18)]">
                  <img
                    src="https://images.pexels.com/photos/36477913/pexels-photo-36477913.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                    alt="Tropical beachfront hotel at sunset"
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* Floating app card */}
                <div className="absolute -right-4 top-8 lg:-right-8 rounded-2xl bg-navy-800 shadow-[0_20px_40px_-15px_rgba(21,22,42,0.4)] p-5 w-52">
                  <div className="flex items-center gap-2 mb-3">
                    <img src="/Minchi_Logo.png" alt="" className="h-5 w-5 object-contain" aria-hidden />
                    <span className="text-xs font-semibold text-white">MinchiHQ</span>
                  </div>
                  <p className="text-xs text-navy-300 mb-2">Good morning, Your Business</p>
                  <div className="space-y-2">
                    {['Capture / Upload', 'Check Insights', 'Ask Minchi'].map((item) => (
                      <div key={item} className="rounded-lg bg-navy-700/60 px-3 py-2 text-xs text-white font-medium">{item}</div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
            <div className="order-1 lg:order-2">
              <Reveal>
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-navy-400 mb-6">
                  The Solution
                </span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="font-display text-5xl lg:text-6xl font-bold leading-[1.0] tracking-tightest text-navy-800">
                  Your business<br />headquarters,{' '}
                  <span className="text-brand-orange">in your pocket.</span>
                </h2>
                <div className="mt-5 h-0.5 w-10 bg-brand-orange" />
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-8 text-lg text-navy-500 leading-relaxed">
                  MinchiHQ brings your business information, documents and daily operations into one simple place — so you can stay informed, in control and supported, wherever you are.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-10 grid grid-cols-3 gap-4">
                  {[
                    { icon: '↑', label: 'Capture / Upload', desc: 'Send your business records in seconds.' },
                    { icon: '▲', label: 'Check Insights', desc: 'Understand your business at a glance.' },
                    { icon: '◈', label: 'Ask Minchi', desc: 'Get answers, clarity and next steps with AI.' },
                  ].map((item) => (
                    <div key={item.label} className="rounded-2xl bg-white border border-navy-100 p-4 text-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-12px_rgba(21,22,42,0.15)]">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-yellow/20 mb-3">
                        <span className="text-brand-orange font-bold text-sm">{item.icon}</span>
                      </div>
                      <p className="text-xs font-semibold text-navy-800 leading-tight mb-1">{item.label}</p>
                      <p className="text-xs text-navy-400 leading-snug">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <Reveal>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-navy-400 mb-6">
                How It Works
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                A simple flow for{' '}
                <span className="text-brand-orange">your business.</span>
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500">
                Bring in your business records, let MinchiHQ organise and understand them, and get the outcomes you need.
              </p>
            </Reveal>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { n: '01', label: 'Bring In', body: 'Capture, upload or receive your business records and documents.' },
              { n: '02', label: 'Organise', body: 'We keep your information structured, matched and ready.' },
              { n: '03', label: 'Get Outcomes', body: 'Check your accounts, explore insights and Ask Minchi.' },
            ].map((step, i) => (
              <Reveal key={step.n} delay={(i + 1) as 1 | 2 | 3}>
                <div className="relative rounded-3xl border border-navy-100 bg-white p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1 group">
                  <span className="font-display text-5xl font-bold text-brand-orange/15 absolute top-6 right-8 select-none">{step.n}</span>
                  <div className="relative">
                    <span className="inline-block font-display text-xs font-bold text-brand-orange mb-4">{step.n}</span>
                    <h3 className="font-display text-2xl font-bold text-navy-800 mb-3">{step.label}</h3>
                    <p className="text-navy-500 text-sm leading-relaxed">{step.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={4}>
            <div className="mt-14 max-w-5xl mx-auto rounded-3xl bg-navy-800 p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 relative overflow-hidden">
              <div className="absolute inset-0 opacity-30" style={{backgroundImage: 'radial-gradient(circle at 20% 50%, #F97316 0%, transparent 50%), radial-gradient(circle at 80% 50%, #EAB308 0%, transparent 50%)'}} aria-hidden />
              <div className="relative text-center lg:text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-navy-300 mb-2">Supported by people and technology</p>
                <p className="text-xl font-bold text-white">People. Technology. Minchi AI.</p>
                <p className="mt-2 text-navy-300 text-sm">A dedicated team, smart automation and AI work together to keep your business running smoothly.</p>
              </div>
              <Link
                to="/how-it-works"
                className="relative group shrink-0 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-navy-800 transition-all duration-300 hover:bg-navy-50 hover:gap-3"
              >
                How it works
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== TRUSTED BUSINESSES ===== */}
      <section className="pb-24 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="relative border-y border-navy-100 bg-white/60 py-8 overflow-hidden">
            <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
              Trusted by growing businesses across Sri Lanka
            </p>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" aria-hidden />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" aria-hidden />
              <div className="marquee w-max items-center gap-14 pr-14">
                {[...clientLogos, ...clientLogos].map((name, i) => (
                  <span key={`${name}-${i}`} className="flex shrink-0 items-center gap-2.5 text-lg font-display font-semibold text-navy-300 whitespace-nowrap">
                    <span className="h-2 w-2 rounded-full bg-navy-100" aria-hidden />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== THE OUTCOME ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/29614941/pexels-photo-29614941.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt=""
            aria-hidden
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-white/90" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <Reveal>
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-navy-400 mb-6">
                  The Outcome
                </span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="font-display text-6xl lg:text-7xl font-bold leading-[1.0] tracking-tightest text-navy-800">
                  More time<br />for what<br />
                  <span className="text-brand-orange">matters.</span>
                </h2>
                <div className="mt-5 h-0.5 w-10 bg-brand-orange" />
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-8 text-lg text-navy-500 leading-relaxed">
                  Get your business organised, keep it under control and create space for the things that matter most in your life.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to="/solutions"
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-navy-200 px-8 py-4 text-sm font-semibold text-navy-800 transition-all duration-300 hover:border-navy-300 hover:bg-white hover:gap-3"
                  >
                    See Solutions
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {outcomes.map((item, i) => (
                <Reveal key={item.title} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                  <div className="rounded-2xl bg-white border border-navy-100 p-5 h-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-12px_rgba(21,22,42,0.15)] hover:border-brand-orange/20">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-yellow/15 mb-4">
                      <item.icon className="h-5 w-5 text-brand-orange" />
                    </div>
                    <p className="text-sm font-semibold text-navy-800 leading-snug">{item.title}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== BUILT FOR HOSPITALITY ===== */}
      <section className="py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Reveal>
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-navy-400 mb-6">
                  Who It's For
                </span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Designed for<br />hospitality &amp; tourism{' '}
                  <span className="text-brand-orange">businesses.</span>
                </h2>
                <div className="mt-5 h-0.5 w-10 bg-brand-orange" />
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-8 text-lg text-navy-500 leading-relaxed">
                  Built around the real needs of restaurants, cafés, hotels and other hospitality businesses across Sri Lanka's South Coast and beyond.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-10 grid grid-cols-2 gap-3">
                  {[
                    'Restaurants & Cafés',
                    'Hotels & Villas',
                    'Hostels & Stays',
                    'Events & Experiences',
                    'Multi-location Operations',
                    'Resorts & Boutique Properties',
                  ].map((type) => (
                    <div key={type} className="flex items-center gap-2 text-sm text-navy-600 font-medium">
                      <span className="h-4 w-4 rounded-full bg-brand-orange/15 flex items-center justify-center shrink-0">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
                      </span>
                      {type}
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={4}>
                <Link
                  to="/serve"
                  className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3"
                >
                  Who we serve
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Reveal delay={1}>
                <div className="rounded-[1.5rem] overflow-hidden aspect-[3/4] shadow-[0_20px_40px_-15px_rgba(21,22,42,0.15)]">
                  <img
                    src="https://images.pexels.com/photos/31039340/pexels-photo-31039340.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                    alt="Cozy outdoor cafe in Galle, Sri Lanka"
                    className="h-full w-full object-cover"
                  />
                </div>
              </Reveal>
              <div className="flex flex-col gap-4">
                <Reveal delay={2}>
                  <div className="rounded-[1.5rem] overflow-hidden aspect-[3/2.5] shadow-[0_20px_40px_-15px_rgba(21,22,42,0.15)]">
                    <img
                      src="https://images.pexels.com/photos/36477913/pexels-photo-36477913.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                      alt="Beachfront hotel at sunset"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Reveal>
                <Reveal delay={3}>
                  <div className="rounded-[1.5rem] overflow-hidden aspect-[3/2.5] shadow-[0_20px_40px_-15px_rgba(21,22,42,0.15)]">
                    <img
                      src="https://images.pexels.com/photos/31039337/pexels-photo-31039337.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                      alt="Beautifully lit cafe at night in Sri Lanka"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CLOSING CTA ===== */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="relative rounded-[3rem] overflow-hidden bg-navy-800 px-10 py-20 lg:px-20 lg:py-24 text-center">
            <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(circle at 15% 60%, #F97316 0%, transparent 45%), radial-gradient(circle at 85% 40%, #EAB308 0%, transparent 45%)'}} aria-hidden />
            <div className="relative max-w-2xl mx-auto">
              <Reveal>
                <div className="flex justify-center mb-8">
                  <img src="/Minchi_Logo.png" alt="" className="h-12 w-12 object-contain" aria-hidden />
                </div>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-white">
                  A simpler, more connected<br />way to run your business.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-300">
                  Greater clarity today. A stronger business tomorrow.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-navy-800 transition-all duration-300 hover:bg-navy-50 hover:gap-3"
                  >
                    Let's Refresh
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to="/solutions"
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10 hover:gap-3"
                  >
                    View All Solutions
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
