import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  AudioLines,
  Check,
  ChevronDown,
  Feather,
  GitBranch,
  Globe2,
  KeyRound,
  Lightbulb,
  LockKeyhole,
  Menu,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  Sprout,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  AppScreens,
  InsightPreview,
  MindMap,
  NotePreview,
  type PreviewMode,
} from "@/components/product-preview";
import { product } from "@/lib/product";
import contourAsset from "@/assets/quiet-contours.png.asset.json";

const title = "Creator Expansion OS — A calmer space for your creative mind";
const description =
  "A private, neurodivergent-friendly thinking space. Turn brain-dumps into clarity, connect your ideas, discover your patterns, and think on the go with Telegram. Free to start.";
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function StartButton({
  label = "Try it free",
  compact = false,
}: {
  label?: string;
  compact?: boolean;
}) {
  if (product.appUrl)
    return (
      <Button asChild variant="gold" size={compact ? "default" : "cta"}>
        <a href={product.appUrl} target="_blank" rel="noopener noreferrer">
          {label}
          <ArrowUpRight size={14} />
        </a>
      </Button>
    );
  return (
    <Button
      variant="gold"
      size={compact ? "default" : "cta"}
      disabled
      title="The app link is awaiting confirmation"
    >
      {label}
      <ArrowUpRight size={14} />
    </Button>
  );
}

const values = [
  {
    icon: AudioLines,
    title: "Messy is welcome here",
    copy: "Half-formed ideas. Tangents. All of it. Start with what’s in your head, not a perfect plan.",
  },
  {
    icon: GitBranch,
    title: "Think outside the list",
    copy: "See the connections between your thoughts. Follow your own threads, in your own order.",
  },
  {
    icon: Lightbulb,
    title: "Understand your rhythm",
    copy: "Notice the patterns in how you think and create. More self-understanding, less self-judgment.",
  },
  {
    icon: Sprout,
    title: "Create without the push",
    copy: "Make room for ideas and small next steps. Your energy gets a say, too.",
  },
];
const walkthrough = {
  notes: {
    kicker: "FROM A TANGLE TO A THREAD",
    title: "Let it all out. Find a little clarity.",
    copy: "Put the thoughts down just as they arrive. Creator Expansion OS helps turn your brain-dump into structured notes and useful insights—without sanding away what makes your thinking yours.",
  },
  map: {
    kicker: "MAKE ROOM FOR NON-LINEAR THINKING",
    title: "See the connections, not just the tasks.",
    copy: "Explore your thoughts in a mind map. Connect ideas, follow unexpected threads, and see a bigger picture that a straight-line to-do list can miss.",
  },
  insights: {
    kicker: "A LITTLE MORE SELF-UNDERSTANDING",
    title: "Your patterns have something to tell you.",
    copy: "The cognitive insight engine surfaces connections over time. Get to know your creative rhythms and recurring themes, with reflections that support you rather than judge you.",
  },
};
const faqs = [
  {
    q: "Do I need to be a creator—or have a diagnosis?",
    a: "No. This is a thinking space for neurodivergent adults and anyone who finds traditional productivity tools overwhelming. You don’t need a diagnosis, a content calendar, or a finished idea to start.",
  },
  {
    q: "What can I use right now?",
    a: "Brain-dump structuring, mind maps, cognitive insights, Telegram check-ins, multilingual support, and BYOK or managed model options are live now. Scheduling and automated cross-platform posting are on the roadmap, not available yet.",
  },
  {
    q: "Is it really free to start?",
    a: "Yes. You can start for free. The paywall is only for premium model access—not a requirement to begin exploring your thoughts.",
  },
  {
    q: "What does local-first mean for my privacy?",
    a: "Your thinking space is designed around local-first, privacy-respecting use. Your data isn’t mined. AI processing depends on the model you choose, so check that provider’s data terms before sharing sensitive information.",
  },
  {
    q: "Can I use my own AI key, or think on the go?",
    a: "Both. Bring your own key (BYOK) or use managed models. Pair your account with the Creator Expansion OS Telegram bot to check in and capture thoughts while you’re away from your desk.",
  },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [feature, setFeature] = useState<PreviewMode>("notes");
  const active = walkthrough[feature];
  const nav = [
    { label: "Why it’s different", href: "#why" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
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
          <a href="#" aria-label="Creator Expansion OS home" className="flex items-center gap-3">
            <span className="brand-mark">
              <Sparkles size={19} strokeWidth={1.3} />
            </span>
            <span className="brand-name">
              Creator Expansion OS<small>A little space. A lot of possibility.</small>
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
            src={contourAsset.url}
            className="hero-art"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
          />
          <div className="page-width">
            <div className="eyebrow">
              <Sparkles size={13} /> FOR MINDS THAT DON’T MOVE IN STRAIGHT LINES
            </div>
            <h1>Creator Expansion OS</h1>
            <p className="hero-tagline">Your mind. A little more room.</p>
            <p className="hero-copy">
              A calmer thinking space for your wonderfully non-linear mind.
              <br className="hidden sm:block" /> Untangle your thoughts, find your patterns, and
              create at your pace.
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
            <p className="hero-fineprint">Free to start. No perfect routines required.</p>
            <AppScreens />
            <div className="trust-line">
              <span>
                <ShieldCheck size={13} /> Private by design
              </span>
              <span>
                <Globe2 size={13} /> Think in your language
              </span>
              <span>
                <Feather size={13} /> Made for your kind of mind
              </span>
            </div>
          </div>
        </section>
        <section id="why" className="section">
          <div className="page-width">
            <p className="section-kicker">NOT ANOTHER WAY TO DO MORE</p>
            <h2 className="section-title">
              Built for how your mind
              <br className="hidden sm:block" /> actually works.
            </h2>
            <p className="section-description">
              You don’t need to become a different person to make things.
              <br className="hidden sm:block" /> You need a space that makes sense for you.
            </p>
            <div className="value-grid">
              {values.map(({ icon: Icon, title: valueTitle, copy }) => (
                <div key={valueTitle}>
                  <Icon className="value-icon" />
                  <h3>{valueTitle}</h3>
                  <p className="body-copy">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="how-it-works" className="section bg-panel">
          <div className="page-width">
            <div className="text-center">
              <p className="section-kicker">LESS FRICTION. MORE BREATHING ROOM.</p>
              <h2 className="section-title">Start where you are.</h2>
              <p className="section-description mx-auto">
                No elaborate setup. No new system to master.
              </p>
            </div>
            <div className="steps">
              {[
                {
                  n: "01",
                  title: "Let the thoughts land",
                  text: "Brain-dump an idea, a feeling, or everything at once. You can be unfinished here.",
                },
                {
                  n: "02",
                  title: "Find the threads",
                  text: "Turn the tangle into structured notes. See connections in your mind map and insights.",
                },
                {
                  n: "03",
                  title: "Take your next small step",
                  text: "Return to an idea, notice a pattern, or make a little something. At a pace that feels like yours.",
                },
              ].map((step) => (
                <div key={step.n}>
                  <p className="step-number">{step.n}</p>
                  <h3>{step.title}</h3>
                  <p className="body-copy">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="features" className="section">
          <div className="page-width">
            <p className="section-kicker">A SIDEKICK FOR YOUR THINKING</p>
            <h2 className="section-title">
              From scattered thoughts
              <br className="hidden sm:block" /> to something that feels like you.
            </h2>
            <div className="feature-tabs" role="tablist" aria-label="Explore available features">
              {[
                { id: "notes" as const, label: "Brain-dump", icon: Feather },
                { id: "map" as const, label: "Mind map", icon: GitBranch },
                { id: "insights" as const, label: "Cognitive insights", icon: Sparkles },
              ].map(({ id, label, icon: Icon }) => (
                <Button
                  key={id}
                  variant="tab"
                  role="tab"
                  aria-selected={feature === id}
                  data-active={feature === id}
                  aria-controls="feature-panel"
                  onClick={() => setFeature(id)}
                >
                  <Icon />
                  {label}
                </Button>
              ))}
            </div>
            <div className="feature-layout" id="feature-panel" role="tabpanel" aria-label={feature}>
              <div>
                <span className="status-label">
                  <span className="live-dot" /> AVAILABLE NOW
                </span>
                <p className="section-kicker mt-5">{active.kicker}</p>
                <h3>{active.title}</h3>
                <p className="body-copy">{active.copy}</p>
              </div>
              <div>
                <div className="feature-visual">
                  {feature === "notes" ? (
                    <NotePreview />
                  ) : feature === "map" ? (
                    <>
                      <div className="mb-5 flex items-center gap-2 text-xs text-primary">
                        <GitBranch size={14} /> A little perspective
                      </div>
                      <MindMap />
                    </>
                  ) : (
                    <InsightPreview />
                  )}
                </div>
                <p className="feature-note">Illustrative example</p>
              </div>
            </div>
            <div className="feature-bottom">
              <div>
                <Send size={21} strokeWidth={1.3} className="text-primary" />
                <h4>Your sidekick, on Telegram</h4>
                <p className="body-copy">
                  Pair your account, check in, and catch a thought while it’s fresh. A thinking
                  space that comes along with you.
                </p>
                <Button asChild variant="link" className="mt-3 h-auto p-0 text-xs">
                  <a href={product.telegramUrl} target="_blank" rel="noopener noreferrer">
                    Open Telegram bot
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
              <div>
                <Globe2 size={21} strokeWidth={1.3} className="text-primary" />
                <h4>Your thoughts. Your language.</h4>
                <p className="body-copy">
                  Multilingual support gives you room to express yourself in the language that feels
                  natural to you.
                </p>
              </div>
              <div>
                <KeyRound size={21} strokeWidth={1.3} className="text-primary" />
                <h4>A choice in how you use AI</h4>
                <p className="body-copy">
                  Use managed models for a simpler start, or bring your own key. Premium models are
                  there when you want them.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="privacy" className="section privacy-band">
          <div className="page-width">
            <div className="privacy-inner">
              <LockKeyhole className="privacy-symbol" />
              <div>
                <p className="section-kicker">YOUR MIND IS NOT A DATA SOURCE</p>
                <h2 className="section-title">A private space means private.</h2>
                <p className="section-description">
                  Local-first and privacy-respecting by design. Your thoughts aren’t mined. Your
                  inner world belongs to you—not to someone else’s business model.
                </p>
                <p className="body-copy mt-4">
                  When using AI, your chosen model provider’s data terms apply. You stay in control
                  of what you share.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="pricing" className="section">
          <div className="page-width text-center">
            <p className="section-kicker">START SMALL. KEEP YOUR OPTIONS OPEN.</p>
            <h2 className="section-title">Room to think, free to start.</h2>
            <p className="section-description mx-auto">
              The paywall is for premium models. Not for permission to begin.
            </p>
            <div className="pricing-grid">
              <div className="free-plan">
                <span className="status-label">
                  <span className="live-dot" /> AVAILABLE NOW
                </span>
                <h3 className="mt-3">Your thinking space</h3>
                <p className="plan-price">
                  Free <small>to start</small>
                </p>
                <ul className="plan-list">
                  {[
                    "Brain-dumps, structured notes & insights",
                    "Non-linear mind maps",
                    "Personal cognitive patterns",
                    "Telegram & multilingual support",
                    "Local-first, privacy-respecting design",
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
                  <span className="text-[10px]">WHEN YOU WANT A LITTLE MORE</span>
                </div>
                <h3 className="mt-4">Premium model access</h3>
                <p className="body-copy mt-4">
                  More model choice, when it’s useful to you. Keep the same gentle thinking space.
                </p>
                <ul className="plan-list">
                  {[
                    "Access to premium managed models",
                    "Bring your own key as an alternative",
                    "Choose what works for your needs",
                  ].map((text) => (
                    <li key={text}>
                      <Check />
                      {text}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="quiet" size="cta">
                  <a href={`mailto:${product.contactEmail}?subject=Premium%20model%20pricing`}>
                    Ask about premium access
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
        <section id="roadmap" className="section bg-panel">
          <div className="page-width roadmap-inner">
            <div>
              <p className="section-kicker">ON THE ROADMAP</p>
              <h2 className="section-title">What’s coming next.</h2>
              <p className="section-description">
                Scheduling and automated posting across platforms.
                <br className="hidden sm:block" /> A little less admin between the idea and the
                world.
              </p>
            </div>
            <div className="max-w-xs">
              <span className="upcoming-label">UPCOMING · NOT AVAILABLE YET</span>
              <p className="body-copy mt-4">
                We’re building toward it thoughtfully. For now, your thinking and creating space is
                ready when you are.
              </p>
            </div>
          </div>
        </section>
        <section id="faq" className="section">
          <div className="page-width faq-layout">
            <div>
              <p className="section-kicker">A FEW THINGS YOU MIGHT BE WONDERING</p>
              <h2 className="section-title">A little more clarity.</h2>
              <p className="body-copy mt-5">Something else on your mind?</p>
              <Button asChild variant="link" className="h-auto p-0 text-xs">
                <a href={`mailto:${product.contactEmail}`}>
                  Say hello
                  <ArrowUpRight />
                </a>
              </Button>
            </div>
            <Accordion type="single" collapsible>
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.q} value={`faq-${index}`}>
                  <AccordionTrigger className="py-5 text-[13px] leading-relaxed">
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
            <p className="hero-fineprint">Free to start. Always at your pace.</p>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="page-width footer-inner">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-primary" />
            <span className="font-display text-sm">Creator Expansion OS</span>
          </div>
          <div className="flex flex-wrap gap-6 text-xs text-muted-foreground">
            <a href={`mailto:${product.contactEmail}`} className="hover:text-primary">
              {product.contactEmail}
            </a>
            <a
              href={product.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-primary"
            >
              <MessageCircle size={12} />
              Telegram
            </a>
            <a href="#privacy" className="hover:text-primary">
              Privacy
            </a>
            <a href="#faq" className="hover:text-primary">
              FAQ
            </a>
          </div>
          <p className="text-[10px] text-muted-foreground">Made with room for you.</p>
        </div>
      </footer>
    </div>
  );
}
