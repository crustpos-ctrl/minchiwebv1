import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileCheck2,
  FileText,
  Layers3,
  MessageCircle,
  NotebookTabs,
  Package,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, breadcrumbSchema, webPageSchema } from '../lib/seo';

const orangeGradient = 'linear-gradient(100deg, #FF5C1A 0%, #FFCB01 100%)';

const outcomes = [
  { icon: BarChart3, title: 'Business clarity', body: 'See how your business is performing.' },
  { icon: Package, title: 'Financial control', body: 'Keep track of money, accounts and cash flow.' },
  { icon: FileCheck2, title: 'Tax & compliance', body: 'Stay ready for VAT, income tax, EPF/ETF and more.' },
  { icon: Users, title: 'People & payroll', body: 'Manage staff, salaries and related records.' },
  { icon: Layers3, title: 'Costs & inventory', body: 'Understand costs, stock and usage.' },
  { icon: Sparkles, title: 'Insights & advice', body: 'Get clear insights and AI-powered answers from Ask Minchi.' },
];

const industries = [
  { title: 'Restaurants & Cafés', image: 'https://images.pexels.com/photos/21937723/pexels-photo-21937723.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Hotels & Villas', image: 'https://images.pexels.com/photos/36477913/pexels-photo-36477913.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Hostels & Stays', image: 'https://images.pexels.com/photos/14917393/pexels-photo-14917393.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Events & Experiences', image: 'https://images.pexels.com/photos/15046787/pexels-photo-15046787.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
];

const painPoints = [
  { icon: Users, title: 'People to manage.' },
  { icon: NotebookTabs, title: 'Operations to oversee.' },
  { icon: Package, title: 'Suppliers to coordinate.' },
  { icon: FileText, title: 'Payments and expenses to handle.' },
  { icon: BarChart3, title: 'Numbers to understand.' },
  { icon: Clock3, title: 'And always, more decisions to make.' },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-navy-400">
      <img src="/Minchi_Logo.png" alt="" className="h-6 w-6 object-contain" aria-hidden="true" />
      <span>{children}</span>
      <span className="h-px w-12 bg-navy-200" aria-hidden="true" />
    </div>
  );
}

function GradientRule() {
  return <div className="mt-6 h-1 w-16 rounded-full" style={{ backgroundImage: orangeGradient }} />;
}

function ImagePanel({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[2rem] ${className}`}>
      <img src={src} alt={alt} className="h-full w-full object-cover" />
      <div className="absolute inset-x-0 bottom-0 h-1.5" style={{ backgroundImage: orangeGradient }} aria-hidden="true" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        title="MinchiHQ | Business. Refreshed."
        description="Your business headquarters. Capture, organise and understand your business information, then turn it into real business outcomes."
        path="/"
        structuredData={[
          ...baseSchemas(),
          webPageSchema('MinchiHQ | Business. Refreshed.', '/', 'Your business headquarters for clearer decisions, more control and better outcomes.'),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />

      <main className="bg-white text-navy-800">
        {/* Hero: the promise */}
        <section className="relative overflow-hidden pt-32 pb-16 lg:pt-48 lg:pb-24">
          <div className="pointer-events-none absolute -bottom-28 -left-12 h-64 w-[70%] rounded-[50%] opacity-20 blur-2xl" style={{ backgroundImage: orangeGradient }} aria-hidden="true" />
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-10">
            <div className="relative z-10">
              <Reveal><SectionLabel>MinchiHQ · A Keenfor Company</SectionLabel></Reveal>
              <Reveal delay={1}>
                <h1 className="mt-8 max-w-2xl font-display text-6xl font-bold leading-[0.94] tracking-tightest text-navy-800 sm:text-7xl lg:text-[5.5rem]">
                  You built<br />a business.
                </h1>
              </Reveal>
              <Reveal delay={2}>
                <h2 className="mt-4 max-w-2xl font-display text-5xl font-bold leading-[0.96] tracking-tightest text-transparent sm:text-6xl lg:text-[4.8rem]" style={{ backgroundImage: orangeGradient, WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
                  You shouldn&apos;t<br />have to carry it all.
                </h2>
              </Reveal>
              <Reveal delay={3}>
                <GradientRule />
                <h3 className="mt-8 font-display text-2xl font-bold leading-tight text-navy-800">Your Business.<br />Digital Headquarters.</h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-navy-500">A different way to manage your business in Sri Lanka — without adding to your workload.</p>
              </Reveal>
              <Reveal delay={4}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-navy-700 hover:gap-3">Let&apos;s Refresh <ArrowRight className="h-4 w-4" /></Link>
                  <Link to="/solutions" className="group inline-flex items-center justify-center gap-2 rounded-full border border-navy-200 px-7 py-3.5 text-sm font-semibold text-navy-800 transition-all hover:border-navy-400 hover:gap-3">See the outcome <ChevronRight className="h-4 w-4" /></Link>
                </div>
              </Reveal>
            </div>
            <Reveal delay={2} className="relative min-h-[470px] lg:min-h-[620px]">
              <div className="absolute inset-0 rounded-[4rem] bg-navy-50" aria-hidden="true" />
              <ImagePanel
                src="https://images.pexels.com/photos/11118953/pexels-photo-11118953.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="A calm tropical sunset by the sea"
                className="absolute inset-x-8 top-0 bottom-10 rotate-2 shadow-[0_30px_70px_-30px_rgba(21,22,42,0.25)]"
              />
              <div className="absolute bottom-0 left-0 rounded-2xl border border-navy-100 bg-white px-5 py-4 shadow-[0_18px_40px_-18px_rgba(21,22,42,0.25)]">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy-400">Business. Refreshed.</p>
                <p className="mt-1 font-display text-lg font-bold text-navy-800">More life. Less carrying.</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Remember why */}
        <section className="border-y border-navy-100 bg-navy-50/35 py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-10">
            <div>
              <Reveal><SectionLabel>The reason you started</SectionLabel></Reveal>
              <Reveal delay={1}><h2 className="mt-7 font-display text-5xl font-bold leading-[0.98] tracking-tightest text-navy-800 lg:text-6xl">Remember<br />why you started.</h2><GradientRule /></Reveal>
              <Reveal delay={2}>
                <p className="mt-8 max-w-lg text-lg leading-relaxed text-navy-600">Perhaps you wanted to build something of your own. Perhaps you wanted to create a better life for your family, invest in a place you love, build something meaningful, or create opportunities for others.</p>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-navy-500">You imagined the possibilities. But somewhere along the way, the business began asking for more and more of your time.</p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-9 grid gap-3 sm:grid-cols-2">
                  {['More decisions.', 'More responsibilities.', 'More questions.', 'More things to check.'].map((item) => <div key={item} className="flex items-center gap-3 rounded-xl border border-navy-100 bg-white px-4 py-3 text-sm font-semibold text-navy-700"><span className="h-2 w-2 rounded-full bg-brand-orange" />{item}</div>)}
                </div>
              </Reveal>
            </div>
            <Reveal delay={2} className="relative">
              <ImagePanel src="https://images.pexels.com/photos/5668885/pexels-photo-5668885.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Business owner thinking at a table with a laptop" className="aspect-[4/3] shadow-[0_24px_60px_-24px_rgba(21,22,42,0.22)]" />
              <div className="absolute -bottom-6 -left-4 max-w-xs rounded-2xl bg-white p-5 shadow-[0_18px_40px_-18px_rgba(21,22,42,0.25)] sm:-left-8"><p className="border-l-4 border-brand-orange pl-4 font-display text-xl font-bold leading-tight text-navy-800">A successful business should create possibilities for your life, <span className="text-brand-orange">not consume all of it.</span></p></div>
            </Reveal>
          </div>
        </section>

        {/* Reality + hidden cost */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
            <Reveal>
              <div className="h-full rounded-[2rem] border border-navy-100 bg-white p-8 shadow-[0_16px_50px_-30px_rgba(21,22,42,0.22)] lg:p-10">
                <SectionLabel>The reality of business ownership</SectionLabel>
                <h2 className="mt-7 font-display text-4xl font-bold leading-tight tracking-tightest text-navy-800">The working day<br />rarely ends.</h2><GradientRule />
                <p className="mt-7 text-base leading-relaxed text-navy-500">The business keeps you connected — even when you&apos;re away, at home, or on holiday.</p>
                <div className="mt-8 grid gap-3">{painPoints.map(({ icon: Icon, title }) => <div key={title} className="flex items-center gap-3 text-sm font-semibold text-navy-700"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-50"><Icon className="h-4 w-4 text-navy-600" /></span>{title}</div>)}</div>
                <div className="mt-9 border-l-4 border-brand-orange pl-5 font-display text-xl font-bold leading-tight text-navy-800">Owning a business shouldn&apos;t mean being <span className="text-brand-orange">permanently available to it.</span></div>
              </div>
            </Reveal>
            <Reveal delay={1}>
              <div className="h-full rounded-[2rem] bg-navy-800 p-8 text-white lg:p-10">
                <SectionLabel>The hidden cost</SectionLabel>
                <h2 className="mt-7 font-display text-4xl font-bold leading-tight tracking-tightest">Staying in control<br /><span className="text-brand-orange">takes too much.</span></h2><GradientRule />
                <p className="mt-7 text-base leading-relaxed text-navy-200">A business can be rewarding. But when it takes more of your time, it can also quietly take a personal toll.</p>
                <div className="mt-8 grid gap-4">{['Less time with family.', 'Less time for your health.', 'Holidays that turn into work.', 'A mind that rarely switches off.', 'Higher stress, over time.'].map((item) => <div key={item} className="flex items-center gap-3 text-sm font-semibold text-white"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10"><Check className="h-4 w-4 text-brand-yellow" /></span>{item}</div>)}</div>
                <div className="mt-9 rounded-2xl border border-white/10 bg-white/5 p-5 font-display text-xl font-bold leading-tight">You built this business to create a better life. <span className="text-brand-yellow">Not to be busy all the time.</span></div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Different places / people */}
        <section className="border-y border-navy-100 bg-navy-50/35 py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
              <div>
                <Reveal><SectionLabel>For owners & managers</SectionLabel></Reveal>
                <Reveal delay={1}><h2 className="mt-7 font-display text-5xl font-bold leading-[0.98] tracking-tightest text-navy-800">Different places.<br />The same <span className="text-brand-orange">responsibility.</span></h2><GradientRule /></Reveal>
                <Reveal delay={2}><p className="mt-8 text-lg leading-relaxed text-navy-600">Your investment may be in Sri Lanka, while your life is in another city or country.</p><p className="mt-4 text-base leading-relaxed text-navy-500">You&apos;ve entrusted your business to a local team, but staying informed can still be a challenge.</p></Reveal>
                <Reveal delay={3}><div className="mt-8 grid gap-3">{['How is the business performing?', 'Where is the money going?', 'Are expenses properly documented?', 'Am I getting the right information?', 'Can I manage multiple locations easily?'].map((item) => <div key={item} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-navy-700 shadow-sm"><BarChart3 className="h-4 w-4 text-brand-orange" />{item}</div>)}</div></Reveal>
                <Reveal delay={4}><div className="mt-8 border-l-4 border-brand-orange pl-5 font-display text-xl font-bold text-navy-800">Distance should not mean uncertainty.<br /><span className="text-brand-orange">Stay connected to what you&apos;ve built.</span></div></Reveal>
              </div>
              <Reveal delay={2}><ImagePanel src="https://images.pexels.com/photos/13835716/pexels-photo-13835716.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Person walking beside the ocean at sunset" className="aspect-[4/3] shadow-[0_24px_60px_-24px_rgba(21,22,42,0.22)]" /></Reveal>
            </div>
          </div>
        </section>

        {/* Solution and people */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-10">
            <div>
              <Reveal><SectionLabel>The solution</SectionLabel></Reveal>
              <Reveal delay={1}><h2 className="mt-7 font-display text-5xl font-bold leading-[0.98] tracking-tightest text-navy-800">Your business headquarters, <span className="text-brand-orange">in your pocket.</span></h2><GradientRule /></Reveal>
              <Reveal delay={2}><p className="mt-8 text-lg leading-relaxed text-navy-600">MinchiHQ brings your business information, documents and daily operations into one simple place, so you can stay informed, in control and supported — wherever you are.</p></Reveal>
              <Reveal delay={3}><div className="mt-9 grid gap-4 sm:grid-cols-3">{[{ icon: ScanLine, title: 'Capture / Upload', body: 'Send your business records in seconds.' }, { icon: BarChart3, title: 'Check Insights', body: 'Understand your business at a glance.' }, { icon: MessageCircle, title: 'Ask Minchi', body: 'Get answers, clarity and next steps with AI.' }].map(({ icon: Icon, title, body }) => <div key={title} className="rounded-2xl border border-navy-100 p-4"><Icon className="h-5 w-5 text-brand-orange" /><h3 className="mt-4 text-sm font-bold text-navy-800">{title}</h3><p className="mt-2 text-xs leading-relaxed text-navy-500">{body}</p></div>)}</div></Reveal>
            </div>
            <Reveal delay={2} className="relative flex items-center justify-center"><div className="absolute h-72 w-72 rounded-full opacity-25 blur-3xl" style={{ backgroundImage: orangeGradient }} aria-hidden="true" /><img src="/MinchiHQ_Ask_Minchi_App_Interface_50.png" alt="MinchiHQ mobile app interface" className="relative z-10 max-h-[560px] w-auto drop-shadow-[0_30px_35px_rgba(21,22,42,0.22)] transition-transform duration-700 hover:rotate-2" /><div className="absolute bottom-4 right-0 z-20 rounded-2xl bg-white p-4 shadow-[0_18px_40px_-15px_rgba(21,22,42,0.25)]"><p className="text-xs font-bold text-navy-800">Your business.</p><p className="text-xs text-brand-orange">Always within reach.</p></div></Reveal>
          </div>
        </section>

        <section className="border-y border-navy-100 bg-navy-50/35 py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24 lg:px-10">
            <Reveal><ImagePanel src="https://images.pexels.com/photos/6937428/pexels-photo-6937428.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Hospitality team working together in a restaurant kitchen" className="aspect-[4/3] shadow-[0_24px_60px_-24px_rgba(21,22,42,0.22)]" /></Reveal>
            <div><Reveal><SectionLabel>The people behind your business</SectionLabel></Reveal><Reveal delay={1}><h2 className="mt-7 font-display text-5xl font-bold leading-[0.98] tracking-tightest text-navy-800">The people who <span className="text-brand-orange">keep it running.</span></h2><GradientRule /></Reveal><Reveal delay={2}><p className="mt-8 text-lg leading-relaxed text-navy-600">Behind every successful hospitality business are people making it happen.</p><p className="mt-4 text-base leading-relaxed text-navy-500">Managers, supervisors, accountants, receptionists and operational teams handle guests, solve problems, coordinate staff, manage suppliers and keep the business moving.</p></Reveal><Reveal delay={3}><div className="mt-8 border-l-4 border-brand-orange pl-5 font-display text-xl font-bold leading-tight text-navy-800">They need support, too.<br /><span className="text-brand-orange">Your team should focus on guests, not software.</span></div></Reveal></div>
          </div>
        </section>

        {/* Approach + ecosystem */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-3xl text-center"><Reveal><SectionLabel>The approach</SectionLabel></Reveal><Reveal delay={1}><h2 className="mt-7 font-display text-5xl font-bold leading-[0.98] tracking-tightest text-navy-800">A different approach to <span className="text-brand-orange">business management.</span></h2><GradientRule /></Reveal><Reveal delay={2}><p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-navy-500">Keep the way you run your business. Let MinchiHQ take care of your business information, records and insights — accurately, consistently and in the background.</p></Reveal></div>
            <div className="mt-16 grid gap-5 lg:grid-cols-3"><Reveal><div className="rounded-3xl border border-navy-100 bg-white p-8"><span className="text-4xl font-display font-bold text-brand-orange">01</span><h3 className="mt-5 font-display text-2xl font-bold text-navy-800">Your business</h3><p className="mt-3 text-sm leading-relaxed text-navy-500">You manage your business your way, serving guests and running daily operations.</p></div></Reveal><Reveal delay={1}><div className="rounded-3xl bg-navy-800 p-8 text-white"><span className="text-4xl font-display font-bold text-brand-yellow">02</span><h3 className="mt-5 font-display text-2xl font-bold">MinchiHQ</h3><p className="mt-3 text-sm leading-relaxed text-navy-200">We organise, manage and make sense of your business data behind the scenes.</p></div></Reveal><Reveal delay={2}><div className="rounded-3xl border border-navy-100 bg-white p-8"><span className="text-4xl font-display font-bold text-brand-orange">03</span><h3 className="mt-5 font-display text-2xl font-bold text-navy-800">The outcome</h3><p className="mt-3 text-sm leading-relaxed text-navy-500">A more organised, more controlled and more valuable business.</p></div></Reveal></div>
            <Reveal delay={3}><div className="mt-6 rounded-3xl border border-navy-100 bg-navy-50/50 p-8 lg:p-10"><div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6">{[{ icon: Layers3, label: 'Your data', body: 'in one place.' }, { icon: ShieldCheck, label: 'Reliable', body: 'and consistent.' }, { icon: Sparkles, label: 'Actionable', body: 'insights with AI.' }, { icon: ScanLine, label: 'Capture', body: '& collect.' }, { icon: BarChart3, label: 'Understand', body: '& insights.' }, { icon: Users, label: 'Expert', body: 'support.' }].map(({ icon: Icon, label, body }) => <div key={label} className="flex items-center gap-3 sm:block sm:text-center"><Icon className="h-6 w-6 text-brand-orange sm:mx-auto" /><p className="mt-2 text-sm font-bold text-navy-800">{label}</p><p className="text-xs text-navy-500">{body}</p></div>)}</div></div></Reveal>
          </div>
        </section>

        {/* Ecosystem and experience */}
        <section className="border-y border-navy-100 bg-navy-50/35 py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="grid gap-14 lg:grid-cols-2 lg:gap-24"><div><Reveal><SectionLabel>The ecosystem</SectionLabel></Reveal><Reveal delay={1}><h2 className="mt-7 font-display text-5xl font-bold leading-[0.98] tracking-tightest text-navy-800">More than software.<br /><span className="text-brand-orange">A complete business ecosystem.</span></h2><GradientRule /></Reveal><Reveal delay={2}><p className="mt-8 text-lg leading-relaxed text-navy-600">The apps, people and intelligence that work together to keep your business organised, compliant and growing.</p></Reveal><Reveal delay={3}><div className="mt-9 grid gap-3 sm:grid-cols-2">{['Capture & Collect', 'Organise & Manage', 'Understand & Insights', 'Ask Minchi', 'Expert Support', 'Compliant & Ready'].map((item) => <div key={item} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-navy-700"><CheckCircle2 className="h-5 w-5 text-brand-orange" />{item}</div>)}</div></Reveal></div><Reveal delay={2}><div className="relative flex items-center justify-center"><div className="absolute h-64 w-64 rounded-full opacity-20 blur-3xl" style={{ backgroundImage: orangeGradient }} aria-hidden="true" /><div className="relative z-10 flex h-44 w-44 flex-col items-center justify-center rounded-full border-8 border-brand-orange/15 bg-white shadow-[0_20px_50px_-20px_rgba(21,22,42,0.25)]"><img src="/Minchi_Logo.png" alt="" className="h-12 w-12 object-contain" /><span className="mt-2 font-display text-xl font-bold text-navy-800">MinchiHQ</span></div>{[['top-0 left-0','Capture'],['top-0 right-0','Ask Minchi'],['bottom-0 left-0','Organise'],['bottom-0 right-0','Expert support']].map(([position, label]) => <div key={label} className={`absolute ${position} rounded-2xl border border-navy-100 bg-white px-4 py-3 text-center text-xs font-bold text-navy-700 shadow-sm`}>{label}</div>)}</div></Reveal></div></div>
        </section>

        {/* How it works + receive */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="grid gap-16 lg:grid-cols-2 lg:gap-24"><div><Reveal><SectionLabel>How it works</SectionLabel></Reveal><Reveal delay={1}><h2 className="mt-7 font-display text-5xl font-bold leading-[0.98] tracking-tightest text-navy-800">A simple flow for <span className="text-brand-orange">your business.</span></h2><GradientRule /></Reveal><Reveal delay={2}><p className="mt-8 text-lg leading-relaxed text-navy-500">Bring in your business records, let MinchiHQ organise and understand them, and get the outcomes you need.</p></Reveal><div className="mt-10 space-y-5">{[{ n: '01', title: 'Bring In', body: 'Capture, upload or receive your business records and documents.' }, { n: '02', title: 'Organise', body: 'We keep your information structured, matched and ready.' }, { n: '03', title: 'Get Outcomes', body: 'Check your accounts, explore insights and Ask Minchi.' }].map((item, i) => <Reveal key={item.n} delay={(i + 1) as 1 | 2 | 3}><div className="flex gap-5 rounded-2xl border border-navy-100 p-5 transition-all hover:border-brand-orange/40 hover:shadow-sm"><span className="font-display text-2xl font-bold text-brand-orange">{item.n}</span><div><h3 className="font-display text-xl font-bold text-navy-800">{item.title}</h3><p className="mt-1 text-sm text-navy-500">{item.body}</p></div></div></Reveal>)}</div></div><div><Reveal delay={1}><SectionLabel>Receive & collect</SectionLabel></Reveal><Reveal delay={2}><h2 className="mt-7 font-display text-5xl font-bold leading-[0.98] tracking-tightest text-navy-800">Just send a <span className="text-brand-orange">Minchi.</span></h2><GradientRule /></Reveal><Reveal delay={3}><p className="mt-8 text-lg leading-relaxed text-navy-500">Get your business documents to MinchiHQ in the easiest way for you and your partners.</p></Reveal><Reveal delay={4}><div className="mt-10 grid gap-4">{[{ icon: '↗', title: 'Use a Receiving Link', body: 'Open your business’s unique link and send your documents.' }, { icon: '▯', title: 'Send through the MinchiHQ App', body: 'Share directly from your phone.' }, { icon: '⌗', title: 'Scan a QR Code', body: 'Scan each other’s QR code to send instantly.' }].map((item) => <div key={item.title} className="flex gap-4 rounded-2xl bg-navy-50/60 p-5"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl font-bold text-brand-orange">{item.icon}</span><div><h3 className="font-display text-lg font-bold text-navy-800">{item.title}</h3><p className="mt-1 text-sm text-navy-500">{item.body}</p></div></div>)}</div></Reveal><Reveal delay={5}><div className="mt-8 border-l-4 border-brand-orange pl-5 font-display text-xl font-bold text-navy-800">From anyone, <span className="text-brand-orange">anywhere.</span></div></Reveal></div></div></div>
        </section>

        {/* Device experience */}
        <section className="border-y border-navy-100 bg-navy-50/35 py-24 lg:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24"><div><Reveal><SectionLabel>Work your way</SectionLabel></Reveal><Reveal delay={1}><h2 className="mt-7 font-display text-5xl font-bold leading-[0.98] tracking-tightest text-navy-800">Use MinchiHQ on the device <span className="text-brand-orange">that works for you.</span></h2><GradientRule /></Reveal><Reveal delay={2}><p className="mt-8 text-lg leading-relaxed text-navy-500">A seamless experience across mobile, tablet and laptop — so you and your team can stay connected, anytime, anywhere.</p></Reveal><Reveal delay={3}><div className="mt-9 grid grid-cols-3 gap-3">{['Mobile', 'Tablet', 'Laptop'].map((device) => <div key={device} className="rounded-2xl border border-navy-100 bg-white p-4 text-center"><div className="mx-auto h-8 w-5 rounded border-2 border-navy-700" /><p className="mt-3 text-sm font-bold text-navy-800">{device}</p><p className="mt-1 text-xs text-navy-500">Stay connected.</p></div>)}</div></Reveal></div><Reveal delay={2}><div className="relative flex justify-center"><img src="/MinchiHQ_Business_Co-Pilot_Dashboard_50.png" alt="MinchiHQ business dashboard across devices" className="w-full max-w-2xl drop-shadow-[0_30px_35px_rgba(21,22,42,0.2)]" /></div></Reveal></div></div></section>

        {/* Business insights + Ask Minchi */}
        <section className="py-24 lg:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24"><Reveal><div><SectionLabel>Business insights</SectionLabel><h2 className="mt-7 font-display text-5xl font-bold leading-[0.98] tracking-tightest text-navy-800">Explore your business <span className="text-brand-orange">beyond the numbers.</span></h2><GradientRule /><p className="mt-8 text-lg leading-relaxed text-navy-500">Turn your daily business information into clear insights, spot trends, understand what&apos;s working and make better decisions, faster.</p><div className="mt-8 grid gap-3">{['Business performance', 'Trends & opportunities', 'Operational clarity', 'AI-powered insights'].map((item) => <div key={item} className="flex items-center gap-3 text-sm font-bold text-navy-700"><BarChart3 className="h-5 w-5 text-brand-orange" />{item}</div>)}</div><div className="mt-10 border-l-4 border-brand-orange pl-5 font-display text-xl font-bold text-navy-800">From information to direction.<br /><span className="text-brand-orange">Make smarter business moves.</span></div></div></Reveal><Reveal delay={2}><div className="relative"><div className="absolute -inset-4 rounded-[3rem] opacity-20 blur-3xl" style={{ backgroundImage: orangeGradient }} aria-hidden="true" /><img src="/Minchi_Business_Dashboard_Overview.png" alt="MinchiHQ business insights dashboard" className="relative w-full rounded-[2rem] border border-navy-100 shadow-[0_30px_70px_-25px_rgba(21,22,42,0.25)]" /></div></Reveal></div><div className="mt-24 grid items-center gap-16 lg:grid-cols-2 lg:gap-24"><Reveal><div className="relative flex justify-center"><div className="absolute -inset-10 rounded-full opacity-20 blur-3xl" style={{ backgroundImage: orangeGradient }} aria-hidden="true" /><img src="/Minchi_AI.png" alt="Ask Minchi AI business assistant" className="relative max-h-[560px] w-auto rounded-[2rem] object-contain drop-shadow-[0_30px_40px_rgba(21,22,42,0.2)]" /></div></Reveal><div><Reveal><SectionLabel>AI business assistant</SectionLabel></Reveal><Reveal delay={1}><h2 className="mt-7 font-display text-6xl font-bold leading-[0.9] tracking-tightest text-navy-800">Ask<br /><span className="text-brand-orange">Minchi.</span></h2><GradientRule /></Reveal><Reveal delay={2}><p className="mt-8 text-lg leading-relaxed text-navy-500">Get clear, business-ready answers from your own business information.</p></Reveal><Reveal delay={3}><div className="mt-8 grid gap-3">{['Understand performance', 'Find opportunities', 'Make faster decisions'].map((item) => <div key={item} className="flex items-center gap-3 rounded-xl bg-navy-50/60 px-4 py-3 text-sm font-bold text-navy-700"><Sparkles className="h-5 w-5 text-brand-orange" />{item}</div>)}</div></Reveal><Reveal delay={4}><div className="mt-10 border-l-4 border-brand-orange pl-5 font-display text-xl font-bold text-navy-800">Your business questions.<br /><span className="text-brand-orange">Answers from your real data.</span></div></Reveal></div></div></div></section>

        {/* Outcome section */}
        <section className="border-y border-navy-100 bg-navy-50/35 py-24 lg:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24"><div><Reveal><SectionLabel>The outcome</SectionLabel></Reveal><Reveal delay={1}><h2 className="mt-7 font-display text-6xl font-bold leading-[0.92] tracking-tightest text-navy-800">More time<br />for what <span className="text-brand-orange">matters.</span></h2><GradientRule /></Reveal><Reveal delay={2}><p className="mt-8 text-lg leading-relaxed text-navy-500">Get your business organised, keep it under control and create space for the things that matter most in your life.</p></Reveal><Reveal delay={3}><div className="mt-10 rounded-3xl bg-navy-800 p-7 text-white"><p className="font-display text-2xl font-bold leading-tight">The information you have today, for better decisions <span className="text-brand-yellow">tomorrow.</span></p></div></Reveal></div><div className="grid gap-4 sm:grid-cols-2">{outcomes.map(({ icon: Icon, title, body }, i) => <Reveal key={title} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}><div className="h-full rounded-2xl border border-navy-100 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-orange/30 hover:shadow-lg"><Icon className="h-6 w-6 text-brand-orange" /><h3 className="mt-5 font-display text-lg font-bold text-navy-800">{title}</h3><p className="mt-2 text-sm leading-relaxed text-navy-500">{body}</p></div></Reveal>)}</div></div></div></section>

        {/* Who it's for */}
        <section className="py-24 lg:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="grid items-end gap-10 lg:grid-cols-[0.8fr_1.2fr]"><div><Reveal><SectionLabel>Who it&apos;s for</SectionLabel></Reveal><Reveal delay={1}><h2 className="mt-7 font-display text-5xl font-bold leading-[0.98] tracking-tightest text-navy-800">Designed for hospitality &amp; tourism <span className="text-brand-orange">businesses.</span></h2><GradientRule /></Reveal></div><Reveal delay={2}><p className="max-w-xl text-lg leading-relaxed text-navy-500">From single outlets to multi-property operations, MinchiHQ brings your business information together in one place.</p></Reveal></div><div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{industries.map((industry, i) => <Reveal key={industry.title} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}><div className="group relative overflow-hidden rounded-3xl aspect-[0.85]"><img src={industry.image} alt={industry.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent" /><div className="absolute bottom-0 left-0 right-0 p-5"><p className="font-display text-xl font-bold text-white">{industry.title}</p></div></div></Reveal>)}</div><Reveal delay={4}><div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 rounded-2xl bg-navy-50/60 p-6 text-sm font-semibold text-navy-700">{['Multiple outlets and locations', 'F&B, accommodation and mixed operations', 'Local and foreign owners & investors'].map((item) => <span key={item} className="flex items-center gap-2"><Check className="h-4 w-4 text-brand-orange" />{item}</span>)}</div></Reveal></div></section>

        {/* Readiness and onboarding */}
        <section className="border-y border-navy-100 bg-navy-50/35 py-24 lg:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="grid gap-16 lg:grid-cols-2 lg:gap-24"><div><Reveal><SectionLabel>Business readiness for hospitality</SectionLabel></Reveal><Reveal delay={1}><h2 className="mt-7 font-display text-5xl font-bold leading-[0.98] tracking-tightest text-navy-800">A stronger business starts with <span className="text-brand-orange">better information.</span></h2><GradientRule /></Reveal><Reveal delay={2}><p className="mt-8 text-lg leading-relaxed text-navy-500">Keep your business records organised, up to date and ready for what&apos;s next.</p></Reveal><Reveal delay={3}><div className="mt-9 grid gap-3">{['Make better decisions', 'Save time', 'Manage your team & payroll', 'Control costs & inventory', 'Prepare for requirements'].map((item) => <div key={item} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-bold text-navy-700"><CheckCircle2 className="h-5 w-5 text-brand-orange" />{item}</div>)}</div></Reveal><Reveal delay={4}><div className="mt-9 rounded-2xl border border-brand-orange/20 bg-white p-5 text-sm font-semibold text-navy-700"><FileCheck2 className="mr-2 inline h-5 w-5 text-brand-orange" />Be better organised for <span className="text-brand-orange">Tax, VAT, EPF/ETF and Audits.</span></div></Reveal></div><div><Reveal delay={1}><SectionLabel>A clear path to getting started</SectionLabel></Reveal><Reveal delay={2}><h2 className="mt-7 font-display text-5xl font-bold leading-[0.98] tracking-tightest text-navy-800">The <span className="text-brand-orange">28-Day</span><br />Onboarding Roadmap.</h2><GradientRule /></Reveal><Reveal delay={3}><p className="mt-8 text-lg leading-relaxed text-navy-500">A structured journey, designed around your business — not a disruption to it.</p></Reveal><Reveal delay={4}><div className="mt-10 grid gap-3 sm:grid-cols-2">{[{ days: 'Days 1–7', title: 'Listen & Map', body: 'Understand your business, goals and current setup.' }, { days: 'Days 8–17', title: 'Set Up & Absorb', body: 'Get everything ready and start absorbing your business data.' }, { days: 'Days 18–24', title: 'Run & Refine', body: 'Operate smoothly, check results and fine-tune.' }, { days: 'Days 25–28', title: 'Own the Clarity', body: 'Go forward with organised records and clearer insights.' }].map((step) => <div key={step.days} className="rounded-2xl border border-navy-100 bg-white p-5"><p className="text-xs font-bold uppercase tracking-[0.15em] text-brand-orange">{step.days}</p><h3 className="mt-3 font-display text-lg font-bold text-navy-800">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-navy-500">{step.body}</p></div>)}</div></Reveal></div></div></div></section>

        {/* Final outcome */}
        <section className="relative overflow-hidden py-24 lg:py-36"><div className="absolute inset-0 bg-navy-800" aria-hidden="true" /><div className="absolute bottom-0 left-0 right-0 h-28 opacity-90" style={{ backgroundImage: orangeGradient, clipPath: 'ellipse(70% 45% at 50% 100%)' }} aria-hidden="true" /><div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8 lg:px-10"><Reveal><img src="/Minchi_Logo.png" alt="MinchiHQ" className="mx-auto h-16 w-16 object-contain" /></Reveal><Reveal delay={1}><h2 className="mt-8 font-display text-5xl font-bold leading-[0.96] tracking-tightest text-white lg:text-7xl">A more organised business,<br /><span className="text-brand-yellow">ready for what&apos;s next.</span></h2></Reveal><Reveal delay={2}><p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-navy-200">More control, less effort and a business that&apos;s ready for today&apos;s requirements and tomorrow&apos;s growth.</p></Reveal><Reveal delay={3}><div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row"><Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-navy-800 transition-all hover:bg-brand-yellow hover:gap-3">Let&apos;s Refresh <ArrowRight className="h-4 w-4" /></Link><Link to="/solutions" className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 text-sm font-bold text-white transition-all hover:border-white/50 hover:gap-3">Explore MinchiHQ <ArrowRight className="h-4 w-4" /></Link></div></Reveal><Reveal delay={4}><p className="mt-12 font-display text-2xl font-bold text-white">Greater clarity today, a stronger business <span className="text-brand-orange">tomorrow.</span></p></Reveal></div></section>
      </main>
    </>
  );
}
