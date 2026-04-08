import {
  ArrowRight,
  BarChart3,
  Brain,
  CheckCircle2,
  Cpu,
  Globe,
  MessageSquare,
  Rocket,
  Shield,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import { type Easing, motion } from "motion/react";
import { useRef } from "react";
import { Button } from "../components/Button";
import Layout from "../components/Layout";

/* ── Data ─────────────────────────────────────────────── */

const stats = [
  {
    value: "10M+",
    label: "Messages Processed",
    icon: <MessageSquare className="w-5 h-5" />,
  },
  {
    value: "98%",
    label: "Accuracy Rate",
    icon: <CheckCircle2 className="w-5 h-5" />,
  },
  { value: "<1s", label: "Response Time", icon: <Zap className="w-5 h-5" /> },
  { value: "24/7", label: "Uptime", icon: <Shield className="w-5 h-5" /> },
];

const steps = [
  {
    icon: <MessageSquare className="w-6 h-6" />,
    step: "01",
    title: "Ask NovaMind Anything",
    description:
      "Type your question naturally — no commands, no special syntax. NovaMind understands context, nuance, and intent just like a human would.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    step: "02",
    title: "Get Instant Answers",
    description:
      "Receive lightning-fast, deeply contextual responses in under a second. Streaming output starts immediately — no waiting for long answers.",
  },
  {
    icon: <Brain className="w-6 h-6" />,
    step: "03",
    title: "Learn & Improve",
    description:
      "NovaMind adapts to your style and domain over time. The more you interact, the smarter and more personalized it becomes.",
  },
];

const features = [
  {
    icon: <MessageSquare className="w-5 h-5" />,
    title: "Natural Conversation",
    description:
      "Multi-turn context memory that keeps conversations coherent across hundreds of exchanges.",
  },
  {
    icon: <Cpu className="w-5 h-5" />,
    title: "Low Latency",
    description:
      "Streaming responses start appearing in under 300ms. Your users will never feel the wait.",
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified. All data encrypted at rest and in transit. On-prem deployment available.",
  },
  {
    icon: <BarChart3 className="w-5 h-5" />,
    title: "Rich Analytics",
    description:
      "Conversation funnels, drop-off points, intent clusters — everything you need to optimize.",
  },
  {
    icon: <Globe className="w-5 h-5" />,
    title: "100+ Languages",
    description:
      "Native-quality responses in English, Spanish, French, Japanese, Arabic, and 96 more languages.",
  },
  {
    icon: <Sparkles className="w-5 h-5" />,
    title: "Custom Personas",
    description:
      "Give NovaMind your brand's voice, name, and personality for a seamless user experience.",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "Perfect for individuals exploring AI capabilities.",
    cta: "Get Started Free",
    highlight: false,
    features: [
      "500 messages / month",
      "Basic conversation memory",
      "3 language support",
      "Community support",
      "Standard response speed",
    ],
    missing: ["Custom personas", "Analytics dashboard", "API access"],
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For power users and small teams building real products.",
    cta: "Start Pro Trial",
    highlight: true,
    badge: "Most Popular",
    features: [
      "50,000 messages / month",
      "128K token memory",
      "100+ language support",
      "Custom AI personas",
      "Priority response speed",
      "Analytics dashboard",
      "API access & webhooks",
      "Email support",
    ],
    missing: [],
  },
  {
    name: "Enterprise",
    price: "$199",
    period: "/month",
    description: "For teams that need scale, compliance, and control.",
    cta: "Contact Sales",
    highlight: false,
    features: [
      "Unlimited messages",
      "Unlimited memory",
      "All 100+ languages",
      "Multiple AI personas",
      "Dedicated infrastructure",
      "Advanced analytics",
      "Full API access",
      "SOC 2 compliance",
      "Dedicated account manager",
    ],
    missing: [],
  },
];

const chatMessages = [
  {
    id: "msg-1",
    role: "user",
    text: "Can you help me understand quantum computing?",
  },
  {
    id: "msg-2",
    role: "ai",
    text: "Absolutely! Quantum computing uses quantum-mechanical phenomena like superposition and entanglement to process information in ways classical computers can't.",
  },
  {
    id: "msg-3",
    role: "user",
    text: "How does that differ from regular computers?",
  },
  {
    id: "msg-4",
    role: "ai",
    text: "Classical computers use bits (0 or 1), while quantum computers use qubits that can exist as both 0 and 1 simultaneously — enabling exponentially faster computation for certain problems.",
  },
];

/* ── Animation helpers ────────────────────────────────── */

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as Easing },
});

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

/* ── Component ────────────────────────────────────────── */

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Layout>
      {/* ── HERO ───────────────────────────────────────── */}
      <section
        ref={heroRef}
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center hero-gradient grid-bg overflow-hidden pt-16"
      >
        {/* Ambient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full bg-accent/5 blur-[80px] pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Live badge */}
          <motion.div {...fadeIn(0.1)} className="flex justify-center mb-8">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/25 text-sm font-display font-medium text-primary"
              data-ocid="hero-live-badge"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 pulse-glow" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Live Now — Try NovaMind AI Free
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            {...fadeUp(0.2)}
            className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-foreground leading-[1.05] tracking-tight mb-6"
          >
            The AI that <span className="shimmer-text">understands you</span>
            <br />
            like a human.
          </motion.h1>

          <motion.p
            {...fadeUp(0.35)}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10"
          >
            NovaMind AI delivers lightning-fast, deeply contextual conversations
            — whether you're building a customer support bot, a coding
            assistant, or a personal AI companion.
          </motion.p>

          {/* CTAs */}
          <motion.div
            {...fadeUp(0.45)}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => scrollTo("pricing")}
              data-ocid="hero-cta-primary"
              className="group"
            >
              Start Chat Free
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-smooth" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollTo("how-it-works")}
              data-ocid="hero-cta-secondary"
            >
              View Demo
            </Button>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.6,
              ease: [0.22, 1, 0.36, 1] as Easing,
            }}
            className="mt-16 relative"
            data-ocid="hero-visual"
          >
            <div className="relative rounded-2xl overflow-hidden border-glow border border-primary/20 max-w-3xl mx-auto">
              <img
                src="/assets/generated/hero-novamind.dim_1200x700.jpg"
                alt="NovaMind AI neural network visualization"
                className="w-full h-auto object-cover rounded-2xl"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent rounded-2xl" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ──────────────────────────────────────── */}
      <section className="section-gradient py-16" data-ocid="stats-section">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                {...fadeUp(i * 0.1)}
                className="glass border border-border/40 rounded-2xl px-6 py-8 text-center card-hover"
                data-ocid={`stat-${i}`}
              >
                <div className="flex justify-center mb-3 text-primary/70">
                  {stat.icon}
                </div>
                <div className="font-display font-bold text-4xl text-primary cyan-glow mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────────── */}
      <section
        id="how-it-works"
        className="py-24 bg-background"
        data-ocid="how-it-works-section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-display font-semibold uppercase tracking-widest mb-4">
              Process
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-5">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              From your first question to a fully personalized AI — in three
              steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Connector line desktop */}
            <div className="hidden md:block absolute top-[3.5rem] left-1/3 right-1/3 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent pointer-events-none" />

            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                {...fadeUp(i * 0.15)}
                className="relative glass border border-border/40 rounded-2xl p-8 card-hover"
                data-ocid={`step-${i}`}
              >
                {/* Step number */}
                <div className="absolute top-6 right-6 font-mono text-4xl font-bold text-primary/10 select-none">
                  {step.step}
                </div>
                {/* Icon */}
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 text-primary mb-5">
                  {step.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ───────────────────────────────────── */}
      <section
        id="features"
        className="py-24 section-gradient"
        data-ocid="features-section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-display font-semibold uppercase tracking-widest mb-4">
              Capabilities
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-5">
              Built for the demands of tomorrow
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Enterprise-grade intelligence without the enterprise complexity.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                {...fadeUp(i * 0.1)}
                className="glass border border-border/40 rounded-2xl p-6 card-hover"
                data-ocid={`feature-${i}`}
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary mb-4">
                  {feat.icon}
                </div>
                <h3 className="font-display font-semibold text-base text-foreground mb-2">
                  {feat.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIVE DEMO PREVIEW ──────────────────────────── */}
      <section
        id="about"
        className="py-24 bg-background"
        data-ocid="demo-section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp()}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-display font-semibold uppercase tracking-widest mb-6">
                See It In Action
              </div>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-6 leading-tight">
                Real conversations,{" "}
                <span className="text-primary cyan-glow-subtle">
                  real intelligence
                </span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                NovaMind AI remembers context across your entire conversation.
                Ask follow-up questions, change topics, and return later — it
                keeps up with you effortlessly.
              </p>
              <ul className="space-y-3 mb-10">
                {[
                  "Multi-turn memory up to 128K tokens",
                  "Domain-specific fine-tuning",
                  "Seamless tool & function calling",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                variant="primary"
                size="lg"
                onClick={() => scrollTo("pricing")}
                data-ocid="demo-cta"
                className="group"
              >
                Try it yourself
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-smooth" />
              </Button>
            </motion.div>

            {/* Chat Preview */}
            <motion.div
              {...fadeUp(0.2)}
              className="float-animation"
              data-ocid="demo-chat-preview"
            >
              <div className="glass-strong border border-primary/15 rounded-2xl overflow-hidden shadow-cyan-md">
                {/* Chat header */}
                <div className="flex items-center gap-3 px-5 py-4 border-b border-border/40">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/15 border border-primary/30">
                    <Zap className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-sm text-foreground">
                      NovaMind AI
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-primary">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-glow" />
                      Online
                    </div>
                  </div>
                </div>
                {/* Messages */}
                <div className="p-5 space-y-4 max-h-72 overflow-y-auto">
                  {chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-primary/20 border border-primary/20 text-foreground rounded-br-sm"
                            : "bg-muted/50 border border-border/40 text-foreground rounded-bl-sm"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {/* Typing indicator */}
                  <div className="flex justify-start">
                    <div className="bg-muted/50 border border-border/40 rounded-2xl rounded-bl-sm px-4 py-3">
                      <div className="flex gap-1">
                        {["dot-0", "dot-1", "dot-2"].map((dot, dotIdx) => (
                          <div
                            key={dot}
                            className="w-1.5 h-1.5 rounded-full bg-muted-foreground"
                            style={{
                              animation: `bounce 1s ${dotIdx * 0.15}s infinite`,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                {/* Input */}
                <div className="px-5 py-4 border-t border-border/40">
                  <div className="flex items-center gap-3 bg-muted/30 rounded-xl px-4 py-2.5 border border-border/40">
                    <input
                      type="text"
                      placeholder="Ask NovaMind anything..."
                      className="flex-1 bg-transparent text-sm text-muted-foreground placeholder:text-muted-foreground/60 outline-none"
                      readOnly
                      data-ocid="demo-chat-input"
                    />
                    <button
                      type="button"
                      className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary/90 hover:bg-primary transition-smooth"
                      aria-label="Send message"
                      data-ocid="demo-chat-send"
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-primary-foreground" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PRICING ────────────────────────────────────── */}
      <section
        id="pricing"
        className="py-24 section-gradient relative overflow-hidden"
        data-ocid="pricing-section"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-primary/4 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-display font-semibold uppercase tracking-widest mb-4">
              Pricing
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-5">
              Simple, transparent pricing
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Start free. Scale as you grow. No hidden fees, no surprises.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                {...fadeUp(i * 0.1)}
                className={`relative flex flex-col rounded-2xl p-8 card-hover ${
                  plan.highlight
                    ? "glass-strong border border-primary/30 border-glow"
                    : "glass border border-border/40"
                }`}
                data-ocid={`pricing-plan-${i}`}
              >
                {/* Popular badge */}
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-display font-bold">
                    <Star className="w-3 h-3 fill-current" />
                    {plan.badge}
                  </div>
                )}

                {/* Plan header */}
                <div className="mb-6">
                  <h3
                    className={`font-display font-bold text-lg mb-1 ${plan.highlight ? "text-primary" : "text-foreground"}`}
                  >
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display font-bold text-5xl text-foreground">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-muted-foreground text-base">
                        {plan.period}
                      </span>
                    )}
                  </div>
                </div>

                {/* CTA */}
                <Button
                  variant={plan.highlight ? "primary" : "outline"}
                  size="lg"
                  onClick={() => scrollTo("cta")}
                  data-ocid={`pricing-cta-${i}`}
                  className={`w-full mb-8 ${plan.highlight ? "group" : ""}`}
                >
                  {plan.cta}
                  {plan.highlight && (
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-smooth" />
                  )}
                </Button>

                {/* Features */}
                <div className="flex-1 space-y-3">
                  {plan.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/80">{feat}</span>
                    </div>
                  ))}
                  {plan.missing.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-3 opacity-40"
                    >
                      <div className="w-4 h-4 flex-shrink-0 mt-0.5 flex items-center justify-center">
                        <div className="w-3 h-px bg-muted-foreground rounded" />
                      </div>
                      <span className="text-sm text-muted-foreground line-through">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Money-back guarantee */}
          <motion.div {...fadeUp(0.4)} className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full glass border border-border/40 text-sm text-muted-foreground">
              <Shield className="w-4 h-4 text-primary" />
              14-day money-back guarantee · No credit card required for free
              tier · Cancel anytime
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────── */}
      <section
        id="cta"
        className="py-24 relative overflow-hidden"
        data-ocid="cta-section"
      >
        <div className="absolute inset-0 bg-background" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp()}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/25 text-sm font-display font-medium text-primary mb-8">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 pulse-glow" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Free to try — no credit card required
            </div>

            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6 leading-tight">
              Ready to experience
              <br />
              <span className="text-primary cyan-glow">NovaMind AI?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto leading-relaxed">
              Join thousands of developers and businesses already using NovaMind
              AI to build smarter, faster, and more human experiences.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="primary"
                size="xl"
                onClick={() => scrollTo("pricing")}
                data-ocid="cta-primary"
                className="group"
              >
                Start Using NovaMind
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-smooth" />
              </Button>
              <Button
                variant="outline"
                size="xl"
                onClick={() => scrollTo("how-it-works")}
                data-ocid="cta-secondary"
              >
                Watch the Demo
              </Button>
            </div>

            {/* Social proof */}
            <motion.div
              {...fadeUp(0.3)}
              className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
            >
              {[
                "No setup fees",
                "Cancel anytime",
                "SOC 2 certified",
                "99.9% uptime SLA",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary/70" />
                  {item}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
