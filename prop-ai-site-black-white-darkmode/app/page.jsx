
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, BarChart3, Shield, Database, Rocket, Users, Building2, Handshake, Compass, Mail, Phone, ArrowRight, DollarSign, LineChart, ClipboardList } from "lucide-react";
import { ResponsiveContainer, LineChart as RLineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

// ---- Simple mock data for predicted margins (edit as you validate) ----
const marginData = [
  { month: "M1", gross: 22, net: 10 },
  { month: "M2", gross: 28, net: 14 },
  { month: "M3", gross: 35, net: 17 },
  { month: "M4", gross: 40, net: 20 },
  { month: "M5", gross: 48, net: 24 },
  { month: "M6", gross: 55, net: 27 },
  { month: "M7", gross: 60, net: 30 },
  { month: "M8", gross: 66, net: 33 },
  { month: "M9", gross: 70, net: 35 },
  { month: "M10", gross: 75, net: 38 },
  { month: "M11", gross: 80, net: 42 },
  { month: "M12", gross: 85, net: 45 },
];

const Badge = ({ children }) => (
  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20">
    <Sparkles className="h-3 w-3" /> {children}
  </span>
);

const Pill = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-1 text-slate-700 dark:text-gray-300 ring-1 ring-slate-200 dark:ring-white/20">
    <Check className="h-4 w-4" /> {children}
  </span>
);

const Section = ({ id, title, eyebrow, children, right }) => (
  <section id={id} className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div className={`grid grid-cols-1 items-start gap-10 lg:grid-cols-2 ${right ? "lg:[&>div:first-child]:order-2" : ""}`}>
      <div>
        {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-black">{eyebrow}</p>}
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">{title}</h2>
        <div className="mt-6 text-lg leading-7 text-slate-700 dark:text-gray-300">{children}</div>
      </div>
      <div className="lg:mt-0">
        {/* visual slot injected by caller */}
      </div>
    </div>
  </section>
);

const Card = ({ icon: Icon, title, children }) => (
  <div className="group rounded-2xl bg-white p-6 ring-1 ring-slate-200 dark:ring-white/20 dark:bg-black dark:ring-white/20 shadow-sm hover:shadow-md transition-shadow">
    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-black text-black ring-1 ring-white/20 dark:ring-black">
      <Icon className="h-5 w-5" />
    </div>
    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
    <p className="mt-2 text-slate-600 dark:text-gray-300">{children}</p>
  </div>
);

const NavLink = ({ href, children }) => (
  <a href={href} className="text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white dark:text-white transition-colors">
    {children}
  </a>
);


function ThemeToggle(){
  const [isDark, setIsDark] = React.useState(false);
  React.useEffect(() => {
    const current = document.documentElement.classList.contains('dark');
    setIsDark(current);
  }, []);
  const toggle = () => {
    const root = document.documentElement.classList;
    const next = !root.contains('dark');
    if(next){ root.add('dark'); localStorage.setItem('theme','dark'); }
    else { root.remove('dark'); localStorage.setItem('theme','light'); }
    setIsDark(next);
  };
  return (
    <button onClick={toggle}
      className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold ring-1
                 bg-black text-white ring-white/20 hover:opacity-90
                 dark:bg-white dark:text-black dark:ring-white/20 dark:ring-black/20">
      {isDark ? 'Light mode' : 'Dark mode'}
    </button>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* NAV */}
      <header className="sticky top-0 z-40 w-full backdrop-blur bg-white/70 ring-1 ring-slate-200 dark:ring-white/20 dark:bg-black/60 dark:ring-white/20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-2">
            <img src="/logo.svg" alt="Prop AI" className="h-9 w-9 rounded-xl shadow-sm ring-1 ring-white/20 dark:ring-black" />
            <div>
              <p className="text-sm font-semibold leading-none">Prop AI</p>
              <p className="text-xs text-slate-500 leading-none">Predict • Market • Close</p>
            </div>
          </a>
          <nav className="hidden gap-6 md:flex">
            <NavLink href="#problem">Why</NavLink>
            <NavLink href="#solution">Product</NavLink>
            <NavLink href="#personas">For You</NavLink>
            <NavLink href="#proof">Proof</NavLink>
            <NavLink href="#defensibility">Edge</NavLink>
            <NavLink href="#pricing">Pricing</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </nav>
          <div className="hidden md:flex items-center gap-3"><ThemeToggle /></div>
          <a href="#signup" className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-semibold text-white shadow-sm hover:brightness-95">
            Join the Beta <Rocket className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_-10%,#e5e7eb,transparent)] dark:bg-[radial-gradient(60%_60%_at_50%_-10%,#111827,transparent)]" />
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <Badge>AI for Acquisition, Pricing & Conversion</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
              Find. Price. Market. <span className="text-black">Faster.</span>
            </h1>
            <p className="mt-6 text-lg text-slate-700 dark:text-gray-300">
              Prop AI is the all‑in‑one copilot for real estate pros: it surfaces undervalued properties, predicts ARV and DOM, generates high‑converting marketing, and automates lead follow‑up—so you close more deals with less effort.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#signup" className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white shadow-sm hover:brightness-95 dark:bg-white dark:text-black">
                Get Early Access <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#demo" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 dark:text-white ring-1 ring-slate-300 hover:bg-slate-50 dark:bg-neutral-900">
                View Demo
              </a>
              <div className="flex flex-wrap gap-2">
                <Pill>Undervalued Finder</Pill>
                <Pill>ARV & Pricing AI</Pill>
                <Pill>Instant Listings & Ads</Pill>
                <Pill>Lead Nurture Autopilot</Pill>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROBLEM */}
      <Section id="problem" eyebrow="Why now" title="The market moves fast. Your tools should be faster.">
        <ul className="mt-4 space-y-3">
          <li className="flex items-start gap-3"><BarChart3 className="mt-1 h-5 w-5 text-black" /><span><strong>Fragmented workflow:</strong> Comping, marketing, and CRM are siloed; deals slip through cracks.</span></li>
          <li className="flex items-start gap-3"><Database className="mt-1 h-5 w-5 text-black" /><span><strong>Data overload:</strong> MLS + public records + alternative signals = noisy. You need signal, not spreadsheets.</span></li>
          <li className="flex items-start gap-3"><Users className="mt-1 h-5 w-5 text-black" /><span><strong>Inconsistent follow‑up:</strong> 50%+ of leads aren’t touched after day 3. Automation turns interest into appointments.</span></li>
        </ul>
      </Section>

      {/* SOLUTION / PRODUCT */}
      <section id="solution" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-black">What we built</p>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">The Prop AI platform</h2>
        <p className="mt-4 max-w-3xl text-lg text-slate-700 dark:text-gray-300">End‑to‑end, modular, and fast to pilot. Pick a lane or turn on the full stack.</p>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card icon={Compass} title="Deal Finder">
            Cross‑source MLS, public records & alt‑data to flag undervalued or high‑yield properties with confidence bands and explainable comps.
          </Card>
          <Card icon={DollarSign} title="ARV & Pricing AI">
            Predict ARV, DOM, rent, and rehab ranges; generate investor‑ready pro formas in one click.
          </Card>
          <Card icon={LineChart} title="Market Pulse">
            Neighborhood‑level trends, absorption, and price velocity to time listings and offers.
          </Card>
          <Card icon={ClipboardList} title="Instant Listings & Ads">
            Auto‑generate photo‑ready listings, social posts, email blasts, and PPC creatives tailored to your buyer personas.
          </Card>
          <Card icon={Handshake} title="Lead Nurture Autopilot">
            Smart SMS/email sequences that book showings and nudge conversions—fully CRM‑synced.
          </Card>
          <Card icon={Shield} title="Data Trust & Compliance">
            Audit trails, MLS/IDX compliance helpers, PII minimization, and model monitoring.
          </Card>
        </div>
      </section>

      {/* PERSONAS */}
      <Section id="personas" eyebrow="Who it's for" title="Tailored outcomes for each stakeholder">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 dark:ring-white/20 dark:bg-black dark:ring-white/20">
            <h3 className="text-lg font-semibold">Agents & Teams</h3>
            <ul className="mt-3 space-y-2 text-slate-600 dark:text-gray-300">
              <li>+20–40% more appointments via nurture automation</li>
              <li>Comp faster with explainable pricing and ARV</li>
              <li>Listing kits in minutes, not hours</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 dark:ring-white/20 dark:bg-black dark:ring-white/20">
            <h3 className="text-lg font-semibold">Investors & Flippers</h3>
            <ul className="mt-3 space-y-2 text-slate-600 dark:text-gray-300">
              <li>Deal alerts with risk bands and rehab ranges</li>
              <li>Underwrite in one click; export pro formas</li>
              <li>Pipeline analytics for cash velocity</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 dark:ring-white/20 dark:bg-black dark:ring-white/20">
            <h3 className="text-lg font-semibold">Brokerages</h3>
            <ul className="mt-3 space-y-2 text-slate-600 dark:text-gray-300">
              <li>Recruit with AI tools, retain with productivity</li>
              <li>Shared data layer, brand‑safe marketing at scale</li>
              <li>Observability & compliance baked‑in</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* INVESTOR FAQ / PROOF */}
      <section id="proof" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-black">What investors ask</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Traction, data quality, team, defensibility</h2>
            <div className="mt-6 space-y-6 text-slate-700 dark:text-gray-300">
              <div>
                <p className="font-semibold">Traction</p>
                <p>We’re piloting with 5–10 early adopters to validate ROI by use‑case (comp speed, listing conversion, lead response). Clear success metrics, weekly reporting.</p>
              </div>
              <div>
                <p className="font-semibold">Data Sources</p>
                <p>Licensed MLS/IDX where available + public records + alt‑signals (price cuts, permits, walkability, POI changes). Quality via cross‑validation and human‑in‑the‑loop spot checks.</p>
              </div>
              <div>
                <p className="font-semibold">Team</p>
                <p>Full‑stack AI + GTM. We ship fast, start with narrow workflows, and expand by proof—not promises.</p>
              </div>
              <div>
                <p className="font-semibold">Defensibility</p>
                <p>Speed of execution, proprietary labeled comps/feedback loops, vertical integrations (CRM, marketing), and superior UX. Moat grows as we learn from local markets.</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 dark:ring-white/20 dark:bg-black dark:ring-white/20">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Projected Margins (illustrative)</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-gray-300">Assumes beta pricing and progressive automation efficiency over 12 months.</p>
            <div className="mt-4 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RLineChart data={marginData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="gross" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="net" strokeWidth={2} dot={false} />
                </RLineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl bg-slate-50 dark:bg-neutral-900 p-3 ring-1 ring-slate-200 dark:ring-white/20">
                <p className="text-slate-500">CAC (beta, blended)</p>
                <p className="text-slate-900 dark:text-white font-semibold">$120–$180</p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-neutral-900 p-3 ring-1 ring-slate-200 dark:ring-white/20">
                <p className="text-slate-500">Payback</p>
                <p className="text-slate-900 dark:text-white font-semibold">≤ 2 months</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEFENSIBILITY */}
      <Section id="defensibility" eyebrow="Why we win" title="Compound advantage: data, UX, and speed" right>
        <ul className="mt-4 space-y-3">
          <li className="flex items-start gap-3">
            <Shield className="mt-1 h-5 w-5 text-black" />
            <span><strong>Feedback loops:</strong> Every comp, edit, and response trains our models on local nuance.</span>
          </li>
          <li className="flex items-start gap-3">
            <Database className="mt-1 h-5 w-5 text-black" />
            <span><strong>Vertical data joins:</strong> MLS + permits + POIs + macro signals create unique features others ignore.</span>
          </li>
          <li className="flex items-start gap-3">
            <Rocket className="mt-1 h-5 w-5 text-black" />
            <span><strong>Relentless shipping:</strong> Weekly releases; we win by iteration velocity.</span>
          </li>
        </ul>
      </Section>

      {/* PRICING */}
      <section id="pricing" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-black">Beta pricing</p>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Start lean. Scale as you grow.</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 dark:ring-white/20 dark:bg-black dark:ring-white/20">
            <p className="text-sm font-semibold text-black">Starter</p>
            <p className="mt-1 text-3xl font-bold">$79<span className="text-base font-medium text-slate-500">/mo</span></p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-gray-300">
              <li>Deal Finder (local)</li>
              <li>Listing & social generator</li>
              <li>100 AI credits / mo</li>
            </ul>
            <a href="#signup" className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white">Choose Starter</a>
          </div>
          <div className="rounded-2xl bg-black p-6 text-white ring-1 ring-white/20 dark:ring-black">
            <p className="text-sm font-semibold">Pro (Most Popular)</p>
            <p className="mt-1 text-3xl font-bold">$179<span className="text-base font-medium opacity-80">/mo</span></p>
            <ul className="mt-4 space-y-2 text-sm opacity-90">
              <li>Everything in Starter</li>
              <li>ARV & DOM predictions</li>
              <li>Lead Nurture Autopilot</li>
              <li>CRM integrations</li>
            </ul>
            <a href="#signup" className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 dark:text-white">Choose Pro</a>
          </div>
          <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 dark:ring-white/20 dark:bg-black dark:ring-white/20">
            <p className="text-sm font-semibold text-black">Brokerage</p>
            <p className="mt-1 text-3xl font-bold">Custom</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-gray-300">
              <li>Multi‑market data joins</li>
              <li>Brand‑safe templates</li>
              <li>Admin & analytics</li>
            </ul>
            <a href="#contact" className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white">Talk to Sales</a>
          </div>
        </div>
      </section>

      {/* BETA SIGNUP / PILOT STRUCTURE */}
      <section id="signup" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-black">Pilot program</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Get into the beta in days</h2>
            <ol className="mt-6 list-decimal space-y-3 pl-5 text-slate-700 dark:text-gray-300">
              <li><strong>Pick focus:</strong> comps/pricing, listing automation, or lead nurture.</li>
              <li><strong>Define success:</strong> e.g., <em>cut comp time by 60%</em> or <em>+25% appointment rate</em>.</li>
              <li><strong>Connect:</strong> MLS/IDX (if applicable), CRM, and your marketing channels.</li>
              <li><strong>Run 2–3 weeks:</strong> weekly check‑ins, dashboards, and a final ROI summary.</li>
            </ol>
            <div className="mt-6 flex flex-wrap gap-2 text-sm text-slate-600 dark:text-gray-300">
              <Pill>5–10 early adopters</Pill>
              <Pill>Weekly reporting</Pill>
              <Pill>ROI summary</Pill>
            </div>
          </div>
          <form className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 dark:ring-white/20 dark:bg-black dark:ring-white/20 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Request Early Access</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-gray-300">We’ll reach out with next steps and a short onboarding checklist.</p>
            <div className="mt-4 grid grid-cols-1 gap-4">
              <input required placeholder="Full name" className="rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-white/20 dark:ring-black" />
              <input required type="email" placeholder="Email" className="rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-white/20 dark:ring-black" />
              <input placeholder="Brokerage / Team (optional)" className="rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-white/20 dark:ring-black" />
              <select className="rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-white/20 dark:ring-black">
                <option>Primary interest</option>
                <option>Deal Finder & ARV</option>
                <option>Listings & Marketing</option>
                <option>Lead Nurture Autopilot</option>
              </select>
              <textarea rows={4} placeholder="What problem should we solve first for you?" className="rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-white/20 dark:ring-black" />
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white hover:brightness-95">
                Submit <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-xs text-slate-500">By submitting, you agree to be contacted about the beta.</p>
            </div>
          </form>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-black p-8 text-white">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-black">Get in touch</p>
              <h3 className="mt-2 text-2xl font-bold">Talk to the Prop AI team</h3>
              <p className="mt-3 text-sm text-slate-300">Have data or integration questions? Want a custom pilot? Email us.</p>
            </div>
            <div className="space-y-2 text-sm">
              <a href="mailto:wyattslinde@icloud.com" className="flex items-center gap-2 hover:underline"><Mail className="h-4 w-4" /> wyattslinde@icloud.com</a>
              <a href="mailto:asayonemitsu@gmail.com" className="flex items-center gap-2 hover:underline"><Mail className="h-4 w-4" /> asayonemitsu@gmail.com</a>
              <a href="mailto:tobiaskell09@gmail.com" className="flex items-center gap-2 hover:underline"><Mail className="h-4 w-4" /> tobiaskell09@gmail.com</a>
            </div>
            <div className="space-y-2 text-sm">
              <a href="tel:+15038697064" className="flex items-center gap-2 hover:underline"><Phone className="h-4 w-4" /> (503) 869‑7064</a>
              <div className="opacity-70">San Francisco • Remote‑first</div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Prop AI. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-slate-900 dark:hover:text-white dark:text-white">Privacy</a>
            <a href="#terms" className="hover:text-slate-900 dark:hover:text-white dark:text-white">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
