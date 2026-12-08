import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Feather,
  Lightbulb,
  LockKeyhole,
  Menu,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AppScreens } from "@/components/product-preview";
import { product } from "@/lib/product";
const contourUrl = "/assets/quiet-contours.png";

const title = "Creator Expansion by Indigos — AI content workspace for non-linear creators";
const description =
  "Too many ideas, no clear start? Dump everything. Creator Expansion finds your strongest idea, gives you one next step, drafts posts in your own voice and schedules them. Telegram companion included. Free for 3 days.";
const siteUrl = "https://indigos.uk";
const shareUrl = `${siteUrl}/assets/og-wheel.png`;
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl },
      { property: "og:image", content: shareUrl },
      {
        property: "og:image:alt",
        content:
          "Creator Expansion by Indigos — Not fewer ideas. The right one, one step at a time.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: shareUrl },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      {
        name: "keywords",
        content:
          "content planning app, AI content assistant, neurodivergent creators, non-linear thinkers, creator workspace, social media post scheduler, brain dump app, Telegram content bot",
      },
    ],
    links: [{ rel: "canonical", href: siteUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Creator Expansion",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web, Telegram",
          url: siteUrl,
          description,
          image: shareUrl,
          publisher: { "@type": "Organization", name: "Indigos", url: siteUrl },
          offers: [
            { "@type": "Offer", name: "3-day free trial", price: "0", priceCurrency: "USD" },
            { "@type": "Offer", name: "Premium model access (one-time, founding price)", price: "29", priceCurrency: "USD" },
            { "@type": "Offer", name: "Credit pack (30 generations)", price: "3", priceCurrency: "GBP" },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
});

function StartButton({ compact = false }: { compact?: boolean }) {
  return (
    <Button asChild variant="gold" size={compact ? "default" : "cta"}>
      <a href={product.appUrl} target="_blank" rel="noopener noreferrer">
        {compact ? "Try free" : "Try it free for 3 days"}
        <ArrowUpRight size={14} />
      </a>
    </Button>
  );
}
const differences = [
  {
    icon: Sparkles,
    number: "01",
    cue: "BUILT FOR YOUR KIND OF MIND",
    title: "A fine-tuned ND model",
    copy: "It weighs every idea you bring from every angle — energy, momentum, audience, what you already started — and surfaces the one with the best chance today. Nothing gets thrown away.",
  },
  {
    icon: Lightbulb,
    number: "02",
    cue: "ADAPTATION, BY YOUR CHOICE",
    title: "Self-recursive adaptation",
    copy: "This is where it becomes yours. Switch it on and it learns how your ideas connect and when you actually follow through, so each reading fits you better. Switch it off any time — it never adapts behind your back.",
  },
  {
    icon: Feather,
    number: "03",
    cue: "A CONTINUING THREAD",
    title: "Memory that carries",
    copy: "The same conversation continues later and on another device. Nothing evaporates overnight.",
  },
];
const steps = [
  {
    n: "01",
    title: "Brain dump",
    text: "Say the messy version — in the app or to the Telegram companion. Every idea, all at once. You can afford to be.",
  },
  {
    n: "02",
    title: "One clear reading",
    text: "Not fewer ideas — the strongest one. It scores everything you said and returns one reading, at most one question, one next action.",
  },
  {
    n: "03",
    title: "Drafts, then scheduled",
    text: "LinkedIn, Instagram, TikTok, Pinterest or X, written from your own words — and scheduled, so it actually goes out.",
  },
  {
    n: "04",
    title: "Memory that carries",
    text: "Projects, conversations and remembered facts are stored against your account. Tomorrow starts where you stopped, on any device.",
  },
];
const principles = [
  {
    title: "One action, not a backlog",
    copy: "A list is another thing to fail at. The app proposes the single next step and keeps it on your dashboard.",
  },
  {
    title: "Guided, not buried",
    copy: "No extra research, no rabbit holes, no twenty open tabs. One step, then the next — at the pace your day allows.",
  },
  {
    title: "Your wording survives",
    copy: "Drafts are written from your own project text and your steer box, so the output still sounds like you.",
  },
  {
    title: "No trackers, nothing sold",
    copy: "This page loads no analytics and no third-party scripts. We do not sell or share what you write.",
  },
];
const faqs = [
  {
    q: "What can I use right now?",
    a: "Brain dump, one reading and one next action, drafts for five channels, scheduled posts, persistent memory, and the Telegram companion.",
  },
  {
    q: "I have too many ideas. Will it make me drop them?",
    a: "No. It doesn’t reduce your ideas — it weighs them. Everything you dump is kept; it simply shows which one has the best chance today and the one step to move it.",
  },
  {
    q: "What does the Telegram companion do?",
    a: "Message or voice-note @CreatorNDbot whenever a thought arrives. It lands in the same memory as the app, so the next reading already knows about it.",
  },
  { q: "What does the free 3 days include?", a: "The full app. Full access, no commitment." },
  {
    q: "What happens to my words?",
    a: "They’re stored against your account so your work continues across devices. Never sold, never shared.",
  },
  {
    q: "What does the one-time payment unlock?",
    a: "$29 once, founding price. Premium model access, yours for good. Bringing your own Buffer key stays free, always.",
  },
  {
    q: "Does it adapt automatically?",
    a: "No. Self-recursive adaptation is opt-in. You choose whether the toggle is on or off.",
  },
];
function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [
    { label: "How it works", href: "#how-it-works" },
    { label: "Why it’s different", href: "#why" },
    { label: "Telegram", href: "#telegram" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ];
  return (
    <div>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <header className="site-header">
        <div className="page-width flex h-full items-center justify-between gap-5">
          <a
            href="#"
            aria-label="Creator Expansion by Indigos home"
            className="flex items-center gap-3"
          >
            <span className="brand-mark">
              <Sparkles size={19} strokeWidth={1.3} />
            </span>
            <span className="brand-name">
              Creator Expansion<small>by Indigos</small>
            </span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <StartButton compact />
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>
      <nav
        id="mobile-navigation"
        className={`page-width mobile-nav ${menuOpen ? "open" : ""}`}
        aria-label="Mobile navigation"
      >
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <main id="main">
        <section className="hero">
          <img
            src={contourUrl}
            className="hero-art"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
          />
          <div className="page-width">
            <div className="eyebrow">
              <Sparkles size={13} /> FOR CREATORS WHOSE MINDS DON’T MOVE IN STRAIGHT LINES
            </div>
            <h1>Creator Expansion</h1>
            <p className="hero-tagline">Your mind. A little more room.</p>
            <p className="hero-copy">
              Twelve ideas, zero posts? Bring them all at once. Creator Expansion weighs every one
              <br className="hidden sm:block" /> and hands you the strongest — with the single step
              that moves it today.
            </p>
            <p className="hero-promise">
              Keep every idea. Start the right one. Drafted in your words, scheduled to go out.
            </p>
            <div className="hero-actions">
              <StartButton />
              <Button asChild variant="quiet" size="cta">
                <a href="#how-it-works">
                  See how it works
                  <ChevronDown size={13} />
                </a>
              </Button>
            </div>
            <p className="hero-fineprint">Free for 3 days. No perfect routines required.</p>
            <div className="trust-line">
              <span>
                <Send size={13} /> Telegram companion
              </span>
              <span>
                <Feather size={13} /> Memory across devices
              </span>
              <span>
                <ShieldCheck size={13} /> Your words stay yours
              </span>
            </div>
            <AppScreens />
          </div>
        </section>
        <section className="section problem-section">
          <div className="page-width problem-inner">
            <div>
              <p className="section-kicker">NOT ANOTHER WAY TO DO MORE</p>
              <h2 className="section-title">
                Built for how your mind
                <br /> actually works.
              </h2>
              <p className="section-description">
                You don’t need to become a different person to make things. You need a space that
                makes sense for you.
              </p>
            </div>
            <blockquote className="pull-quote">
              “You know exactly what to post — until you have to write it.”
            </blockquote>
          </div>
        </section>
        <section id="how-it-works" className="section tonal-band">
          <div className="page-width">
            <p className="section-kicker">LESS FRICTION. MORE BREATHING ROOM.</p>
            <h2 className="section-title">Start where you are.</h2>
            <div className="steps">
              {steps.map((step) => (
                <div key={step.n}>
                  <p className="step-number">{step.n}</p>
                  <h3>{step.title}</h3>
                  <p className="body-copy">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="why" className="section difference-section">
          <div className="page-width difference-layout">
            <div className="difference-intro">
              <p className="section-kicker">A DIFFERENT KIND OF SIDEKICK</p>
              <h2 className="difference-title">
                Not a tidier mind.
                <br />
                <em>
                  A space that
                  <br /> fits yours.
                </em>
              </h2>
              <p className="section-description">
                It doesn’t shrink your ideas. It finds the strongest one, remembers the rest, and
                adapts — when you want it to.
              </p>
              <div className="difference-signature" aria-hidden="true">
                <Sparkles strokeWidth={1} />
                <span>Thought → clarity → a little momentum</span>
              </div>
            </div>
            <div className="difference-details">
              {differences.map(({ icon: Icon, number, cue, title: heading, copy }) => (
                <article className="difference-item" key={heading}>
                  <span className="difference-number">{number}</span>
                  <div>
                    <p className="difference-cue">
                      <Icon size={14} strokeWidth={1.4} />
                      {cue}
                    </p>
                    <h3>{heading}</h3>
                    <p className="body-copy">{copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="telegram" className="section tonal-band">
          <div className="page-width roadmap-inner">
            <div>
              <p className="section-kicker">YOUR TELEGRAM COMPANION</p>
              <h2 className="section-title">Catch the thought before it leaves.</h2>
              <p className="section-description">
                Ideas arrive on a walk, in the queue, at 2am — never at the desk. Text or voice-note
                @CreatorNDbot and it lands in the same memory as the app. Next time you open your
                dashboard, the reading already knows.
              </p>
              <Button asChild variant="gold" size="cta" className="mt-7">
                <a href={product.appUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={15} />
                  Pair Telegram in the app
                  <ArrowUpRight size={14} />
                </a>
              </Button>
            </div>
            <span className="status-label">
              <span className="live-dot" /> LIVE NOW
            </span>
          </div>
        </section>
        <section id="principles" className="section">
          <div className="page-width">
            <p className="section-kicker">WHY IT IS BUILT THIS WAY</p>
            <h2 className="section-title">
              Your work should remember you.
              <br /> It should not own you.
            </h2>
            <div className="steps">
              {principles.map((item) => (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <p className="body-copy">{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="privacy" className="section privacy-band">
          <div className="page-width">
            <div className="privacy-inner">
              <LockKeyhole className="privacy-symbol" />
              <div>
                <p className="section-kicker">YOUR WORDS ARE YOURS</p>
                <h2 className="section-title">A private space means private.</h2>
                <p className="section-description">
                  Your projects, conversations and remembered facts are stored against your account,
                  so your work continues across devices. Never sold. Never shared.
                </p>
                <p className="body-copy mt-4">
                  Your inner world belongs to you — not to someone else’s business model.
                </p>
                <Button asChild variant="link" className="mt-5 h-auto p-0">
                  <a href={product.appUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={15} />
                    Pair Telegram in the app
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
        <section id="pricing" className="section">
          <div className="page-width text-center">
            <p className="section-kicker">START SMALL. KEEP YOUR OPTIONS OPEN.</p>
            <h2 className="section-title">Free for {product.freeTrialDays} days.</h2>
            <p className="section-description mx-auto">
              Full access, no commitment. If it’s not for you, walk away — no hard feelings, no dark
              patterns.
            </p>
            <div className="pricing-grid">
              <div className="free-plan">
                <span className="status-label">
                  <span className="live-dot" /> AVAILABLE NOW
                </span>
                <h3 className="mt-3">Your thinking space</h3>
                <p className="plan-price">
                  Free <small>for {product.freeTrialDays} days</small>
                </p>
                <ul className="plan-list">
                  {[
                    "The full app",
                    "One clear reading & one next action",
                    "Drafts for five channels & scheduled posts",
                    "Memory across sessions & devices",
                    "Telegram companion",
                  ].map((text) => (
                    <li key={text}>
                      <Check />
                      {text}
                    </li>
                  ))}
                </ul>
                <StartButton />
              </div>
              <div className="paid-plan">
                <div className="flex items-center gap-2 text-primary">
                  <Sparkles size={16} />
                  <span className="text-xs">WHEN YOU WANT A LITTLE MORE</span>
                </div>
                <h3 className="mt-4">Premium model access</h3>
                <p className="body-copy mt-4">
                  One payment, yours for good. More model choice, when it’s useful to you. Bringing
                  your own Buffer key stays free.
                </p>
                <div className="payment-option">
                  <span>One-time payment</span>
                  <strong>
                    ${product.paidPrice}
                    <small> USD, founding price</small>
                  </strong>
                </div>
                <Button asChild variant="quiet" size="cta" className="mt-4 w-full">
                  <a href={product.paymentLink} target="_blank" rel="noopener noreferrer">
                    Get premium access
                    <ArrowUpRight />
                  </a>
                </Button>
                <div className="my-5 border-t border-border" />
                <div className="payment-option">
                  <span>
                    Credit pack <small className="text-muted-foreground">30 generations</small>
                  </span>
                  <strong>
                    £{product.creditPackPrice}
                    <small> one-time</small>
                  </strong>
                </div>
                <Button asChild variant="outline" size="cta" className="mt-3 w-full">
                  <a href={product.creditPackLink} target="_blank" rel="noopener noreferrer">
                    Buy a credit pack
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
        <section id="faq" className="section">
          <div className="page-width faq-layout">
            <div>
              <p className="section-kicker">A LITTLE MORE CLARITY</p>
              <h2 className="section-title">Your questions.</h2>
              <p className="body-copy mt-5">Something else on your mind?</p>
              <Button asChild variant="link" className="h-auto p-0">
                <a href={`mailto:${product.contactEmail}`}>
                  Say hello
                  <ArrowUpRight />
                </a>
              </Button>
            </div>
            <Accordion type="single" collapsible>
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.q} value={`faq-${index}`}>
                  <AccordionTrigger className="py-5 text-base leading-relaxed">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="body-copy">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
        <section className="final-cta">
          <div className="page-width">
            <Sparkles size={24} strokeWidth={1.2} className="mx-auto mb-6 text-primary" />
            <h2 className="section-title">
              You don’t need a tidier mind.
              <br />
              Just a little more room.
            </h2>
            <p className="section-description mx-auto mb-7">
              Bring your thoughts as they are. We’ll start there.
            </p>
            <StartButton />
            <p className="hero-fineprint">Free for 3 days. Always at your pace.</p>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="page-width footer-inner">
          <div>
            <span className="font-display text-base">© Creator Expansion</span>
            <p className="mt-2 text-xs text-muted-foreground">
              Founded by Dana Pan · Indigo Atelier, West London
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
            <a href={`mailto:${product.contactEmail}`} className="hover:text-primary">
              {product.contactEmail}
            </a>
            <a href="#privacy" className="hover:text-primary">
              Privacy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
