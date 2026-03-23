"use client";

import { useState } from "react";
import {
  TrendingDown,
  Shield,
  Zap,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Bell,
  Users,
  Activity,
  Star,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  TrendingUp,
  MessageSquare,
  Phone,
  Mail,
  Gift,
} from "lucide-react";

// ─── Health Score Calculator ──────────────────────────────────────────────────

interface Signal {
  label: string;
  description: string;
  weight: number;
  invert?: boolean;
}

const SIGNALS: Signal[] = [
  { label: "Login frequency", description: "% of expected weekly logins", weight: 25 },
  { label: "Core feature adoption", description: "Key features used in last 30 days (out of 10)", weight: 20 },
  { label: "Support ticket volume", description: "Open / escalated tickets (0 = none, 10 = high)", weight: 15, invert: true },
  { label: "NPS / CSAT score", description: "Last survey score (0–10)", weight: 20 },
  { label: "Seat utilization", description: "% of licensed seats active", weight: 20 },
];

function getIntervention(score: number, signals: number[]) {
  const loginScore = signals[0];
  const adoptionScore = signals[1];
  const supportScore = signals[2];
  const npsScore = signals[3];
  const seatScore = signals[4];

  if (score >= 75) {
    return {
      tier: "Healthy",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      icon: "✓",
      headline: "This account is thriving. Focus on expansion.",
      actions: [
        { icon: TrendingUp, label: "Run expansion discovery call", detail: "Explore upsell to higher tier or additional seats." },
        { icon: Star, label: "Request case study / testimonial", detail: "High NPS accounts are ideal advocates." },
        { icon: Gift, label: "Invite to beta program", detail: "Turn champions into product collaborators." },
      ],
    };
  }

  if (score >= 50) {
    return {
      tier: "At Risk",
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-200",
      icon: "!",
      headline: "Warning signs detected. Intervene within 14 days.",
      actions: [
        { icon: Phone, label: "Schedule a QBR or check-in call", detail: loginScore < 5 ? "Login drop suggests disengagement — re-establish value." : "Review progress against their stated goals." },
        { icon: Activity, label: "Send personalized onboarding recap", detail: adoptionScore < 5 ? "Low feature adoption — resurface key workflows." : "Reinforce value delivered so far." },
        { icon: Mail, label: "Deploy targeted email sequence", detail: "3-touch sequence: value recap → case study → offer." },
      ],
    };
  }

  return {
    tier: "Critical",
    color: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-200",
    icon: "✗",
    headline: "High churn probability. Escalate immediately.",
    actions: [
      { icon: AlertTriangle, label: "Executive sponsor outreach", detail: supportScore < 4 ? "Unresolved support issues may be the breaking point — loop in VP/CX." : "Peer-to-peer executive conversation to rebuild trust." },
      { icon: MessageSquare, label: "Emergency health review meeting", detail: "90-min structured session: surface concerns, co-create recovery plan." },
      { icon: Gift, label: "Present retention offer", detail: npsScore < 5 ? "Sentiment is low — consider contract extension incentive or dedicated CSM." : "Lock in renewal early with multi-year discount." },
    ],
  };
}

function HealthScoreCalculator() {
  const [values, setValues] = useState<number[]>([7, 6, 3, 7, 8]);
  const [calculated, setCalculated] = useState(false);

  const computedScore = Math.round(
    SIGNALS.reduce((acc, sig, i) => {
      const raw = sig.invert ? 10 - values[i] : values[i];
      return acc + (raw / 10) * sig.weight;
    }, 0)
  );

  const intervention = getIntervention(computedScore, values);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Account Health Scorer</h3>
          <p className="text-sm text-slate-500 mt-0.5">Adjust signals below to score any account instantly</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${intervention.bg} ${intervention.color} ${intervention.border}`}>
          {intervention.tier}
        </div>
      </div>

      <div className="p-6 space-y-5">
        {SIGNALS.map((sig, i) => (
          <div key={sig.label}>
            <div className="flex justify-between items-baseline mb-1.5">
              <label className="text-sm font-medium text-slate-700">{sig.label}</label>
              <span className="text-xs text-slate-400">{sig.description}</span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={10}
                value={values[i]}
                onChange={(e) => {
                  const next = [...values];
                  next[i] = Number(e.target.value);
                  setValues(next);
                  setCalculated(false);
                }}
                className="flex-1 h-2 rounded-full accent-violet-600 cursor-pointer"
              />
              <span className="w-6 text-right text-sm font-semibold text-slate-700">{values[i]}</span>
            </div>
          </div>
        ))}

        <button
          onClick={() => setCalculated(true)}
          className="w-full mt-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
        >
          Calculate Health Score →
        </button>
      </div>

      {calculated && (
        <div className={`mx-6 mb-6 rounded-xl border ${intervention.border} ${intervention.bg} p-5`}>
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold ${intervention.color} bg-white border ${intervention.border} shadow-sm`}>
              {computedScore}
            </div>
            <div>
              <div className={`text-base font-semibold ${intervention.color}`}>{intervention.tier} Account</div>
              <div className="text-sm text-slate-600 mt-0.5">{intervention.headline}</div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Recommended Interventions</p>
            {intervention.actions.map((action) => (
              <div key={action.label} className="flex gap-3 bg-white rounded-lg p-3 border border-white/60 shadow-sm">
                <action.icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${intervention.color}`} />
                <div>
                  <div className="text-sm font-medium text-slate-800">{action.label}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{action.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────

const faqs = [
  {
    q: "How does RetainIQ integrate with our CRM?",
    a: "RetainIQ connects to Salesforce, HubSpot, and Gainsight via our native integrations. Product usage data syncs from Segment, Mixpanel, or Amplitude. Setup takes under 30 minutes.",
  },
  {
    q: "How accurate are the churn predictions?",
    a: "Our model achieves 89% precision on accounts 90 days before their renewal date, trained on 4M+ B2B SaaS accounts across 200+ companies. You can also layer in your own historical data.",
  },
  {
    q: "Can we customize the health score weights?",
    a: "Yes. Every signal weight is configurable at the workspace level. Enterprise plans include a white-glove tuning session with our data team.",
  },
  {
    q: "Is our customer data secure?",
    a: "RetainIQ is SOC 2 Type II certified and GDPR compliant. All data is encrypted in transit and at rest. We never train shared models on your proprietary data.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div key={i} className="border border-slate-200 rounded-xl overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex justify-between items-center px-5 py-4 text-left hover:bg-slate-50 transition-colors"
          >
            <span className="font-medium text-slate-800 text-sm">{faq.q}</span>
            {open === i ? (
              <ChevronUp className="w-4 h-4 text-slate-400 flex-shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
            )}
          </button>
          {open === i && (
            <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">{faq.a}</div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const features = [
  {
    icon: Activity,
    title: "Real-time health scoring",
    description: "Multi-signal health scores update continuously from product usage, support, NPS, and CRM data — no manual spreadsheets.",
  },
  {
    icon: Bell,
    title: "Churn early warnings",
    description: "Get Slack and email alerts the moment an account starts showing risk signals — 90 days before their renewal date.",
  },
  {
    icon: Zap,
    title: "AI intervention playbooks",
    description: "Every at-risk account gets a tailored playbook: which contacts to reach, what to say, and which offers to make.",
  },
  {
    icon: Users,
    title: "CS team workload balancing",
    description: "Distribute at-risk accounts across your CS team intelligently, based on capacity, account value, and specialist fit.",
  },
  {
    icon: BarChart3,
    title: "Renewal forecasting",
    description: "Predictive revenue forecasting with scenario modeling — see your renewal rate and ARR at risk 6 months out.",
  },
  {
    icon: Shield,
    title: "Segment and benchmark",
    description: "Segment accounts by industry, plan, or region and benchmark their health scores against similar customers.",
  },
];

const metrics = [
  { value: "89%", label: "Prediction accuracy" },
  { value: "34%", label: "Avg churn reduction" },
  { value: "2.1×", label: "CS team efficiency" },
  { value: "< 30m", label: "Time to first insight" },
];

const testimonials = [
  {
    quote: "We cut churn by 28% in our first quarter using RetainIQ. The intervention playbooks are genuinely good — not generic advice.",
    name: "Sarah Chen",
    role: "VP Customer Success, Workstream",
    avatar: "SC",
  },
  {
    quote: "Finally, a health scoring system that doesn't require a data scientist to set up. We were live in an afternoon.",
    name: "Marcus Webb",
    role: "Head of CS, Loopify",
    avatar: "MW",
  },
  {
    quote: "The renewal forecasting alone paid for the subscription. Our CFO now trusts our churn numbers for the first time.",
    name: "Priya Nair",
    role: "CCO, DataBridge",
    avatar: "PN",
  },
];

const plans = [
  {
    name: "Starter",
    price: "$199",
    period: "/month",
    description: "For early-stage SaaS teams getting serious about retention.",
    highlight: false,
    features: [
      "Up to 200 accounts",
      "Health score dashboard",
      "Slack & email alerts",
      "2 CRM integrations",
      "Standard playbook library",
      "Email support",
    ],
  },
  {
    name: "Growth",
    price: "$599",
    period: "/month",
    description: "For scaling CS teams with complex renewal portfolios.",
    highlight: true,
    badge: "Most popular",
    features: [
      "Up to 1,000 accounts",
      "Everything in Starter",
      "AI intervention playbooks",
      "Unlimited integrations",
      "Renewal forecasting",
      "Workload balancing",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large CS orgs with custom data requirements.",
    highlight: false,
    features: [
      "Unlimited accounts",
      "Everything in Growth",
      "Custom signal weights",
      "Dedicated data engineer",
      "SSO & RBAC",
      "SOC 2 report available",
      "SLA & dedicated CSM",
    ],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center">
              <TrendingDown className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-900 text-lg">RetainIQ</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#scorer" className="hover:text-slate-900 transition-colors">Try it</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden sm:block text-sm text-slate-600 hover:text-slate-900 transition-colors">Sign in</button>
            <button className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
              Start free trial
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-200 rounded-full px-4 py-1.5 text-sm text-violet-700 font-medium mb-6">
            <Zap className="w-3.5 h-3.5" />
            AI-powered customer success
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 leading-tight mb-6">
            Stop churn before<br />
            <span className="text-violet-600">it starts.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            RetainIQ scores every customer account in real time, flags churn risk 90 days early, and gives your CS team an AI-generated playbook to intervene — before the renewal conversation is too late.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-4 rounded-xl text-base transition-colors flex items-center gap-2 w-full sm:w-auto justify-center">
              Start 14-day free trial
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="border border-slate-200 hover:border-slate-300 text-slate-700 font-medium px-8 py-4 rounded-xl text-base transition-colors w-full sm:w-auto">
              See a demo →
            </button>
          </div>

          {/* Metrics bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {metrics.map((m) => (
              <div key={m.label} className="text-center">
                <div className="text-3xl font-bold text-slate-900">{m.value}</div>
                <div className="text-sm text-slate-500 mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Everything your CS team needs to retain revenue
            </h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">
              Built for customer success professionals, not data scientists. Insights in hours, not quarters.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-violet-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">How it works</h2>
            <p className="text-slate-500 text-lg">From data to action in three steps.</p>
          </div>
          <div className="space-y-8">
            {[
              {
                step: "01",
                title: "Connect your data sources",
                description: "Plug in your CRM, product analytics, and support tools. RetainIQ normalizes signals from Salesforce, Mixpanel, Zendesk, and 40+ other integrations automatically.",
              },
              {
                step: "02",
                title: "Get real-time health scores",
                description: "Every account gets a live health score calculated from usage, engagement, support volume, NPS, and financial signals. Scores refresh daily or on-demand.",
              },
              {
                step: "03",
                title: "Act on AI-generated playbooks",
                description: "When an account enters the At Risk or Critical zone, your CS reps receive a step-by-step playbook: who to contact, what to say, and what offers to present.",
              },
            ].map((step) => (
              <div key={step.step} className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-violet-600 text-white font-bold text-sm flex items-center justify-center">
                  {step.step}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-lg mb-1">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Scorer */}
      <section id="scorer" className="py-20 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Try the health scorer
            </h2>
            <p className="text-slate-500 text-lg">
              Drag the sliders to model a real account. Get an instant score and intervention playbook.
            </p>
          </div>
          <HealthScoreCalculator />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Trusted by CS teams at growing SaaS companies</h2>
            <p className="text-slate-500">Real results, not fabricated metrics.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-violet-100 flex items-center justify-center text-xs font-bold text-violet-700">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-slate-500 text-lg">No hidden fees. Cancel anytime. Starts saving you ARR from day one.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-7 border relative ${
                  plan.highlight
                    ? "bg-violet-600 border-violet-600 text-white shadow-xl shadow-violet-200"
                    : "bg-white border-slate-200"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">
                    {plan.badge}
                  </div>
                )}
                <div className={`text-sm font-semibold mb-1 ${plan.highlight ? "text-violet-200" : "text-violet-600"}`}>
                  {plan.name}
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className={`text-4xl font-bold ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.highlight ? "text-violet-200" : "text-slate-400"}`}>
                    {plan.period}
                  </span>
                </div>
                <p className={`text-sm mb-6 ${plan.highlight ? "text-violet-100" : "text-slate-500"}`}>
                  {plan.description}
                </p>
                <button
                  className={`w-full py-3 rounded-xl font-semibold text-sm mb-6 transition-colors ${
                    plan.highlight
                      ? "bg-white text-violet-600 hover:bg-violet-50"
                      : "bg-violet-600 text-white hover:bg-violet-700"
                  }`}
                >
                  {plan.price === "Custom" ? "Contact sales" : "Start free trial"}
                </button>
                <ul className="space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${plan.highlight ? "text-violet-200" : "text-emerald-500"}`} />
                      <span className={plan.highlight ? "text-violet-100" : "text-slate-600"}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Frequently asked questions</h2>
          </div>
          <FAQ />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 bg-violet-600">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Your next renewal is already at risk.
          </h2>
          <p className="text-violet-100 text-lg mb-8">
            Start your 14-day free trial. No credit card required. See at-risk accounts in your first hour.
          </p>
          <button className="bg-white text-violet-600 hover:bg-violet-50 font-semibold px-8 py-4 rounded-xl text-base transition-colors inline-flex items-center gap-2">
            Get started for free
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 sm:px-6 border-t border-slate-100">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-violet-600 flex items-center justify-center">
              <TrendingDown className="w-3 h-3 text-white" />
            </div>
            <span className="font-semibold text-slate-700">RetainIQ</span>
          </div>
          <p className="text-xs text-slate-400">© 2026 RetainIQ, Inc. · Privacy · Terms · SOC 2 Certified</p>
          <div className="flex gap-4 text-xs text-slate-500">
            <a href="#" className="hover:text-slate-700">Status</a>
            <a href="#" className="hover:text-slate-700">Docs</a>
            <a href="#" className="hover:text-slate-700">Blog</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
