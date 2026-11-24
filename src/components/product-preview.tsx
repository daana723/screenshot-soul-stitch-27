import { useState } from "react";
import {
  AudioLines,
  Check,
  Feather,
  LayoutDashboard,
  LockKeyhole,
  Share2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import brainDumpAsset from "@/assets/brain-dump.jpg.asset.json";
import draftsAsset from "@/assets/drafts.jpg.asset.json";
import nextActionAsset from "@/assets/next-action.jpg.asset.json";

export type PreviewMode = "notes" | "map" | "insights";

const screens = [
  {
    id: "brain-dump",
    label: "Brain Dump",
    icon: AudioLines,
    src: brainDumpAsset.url,
    alt: "The Brain Dump screen in the app: one large text area for messy ideas, with Save for later, Where was I and Help actions below it.",
    caption: "The opening screen. One text area — and you can afford to be messy.",
  },
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    src: nextActionAsset.url,
    alt: "The dashboard in the app: counts of projects, conversations, open next actions and facts remembered, with one suggested next action.",
    caption: "Counts of what is stored, and one next action — never a list of twenty.",
  },
  {
    id: "social-studio",
    label: "Social Studio",
    icon: Share2,
    src: draftsAsset.url,
    alt: "Social Studio in the app: channel chips, an optional steering box, and a generated LinkedIn draft with copy and delete actions.",
    caption: "Pick where you post, steer the tone, and generate a draft.",
  },
] as const;

type ScreenId = (typeof screens)[number]["id"];

export function AppScreens() {
  const [screen, setScreen] = useState<ScreenId>("brain-dump");
  const active = screens.find((item) => item.id === screen) ?? screens[0];
  return (
    <>
      <div className="product-preview is-screens">
        <div className="preview-top">
          <div className="window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span>Creator Expansion OS</span>
          <span className="flex items-center gap-1.5">
            <LockKeyhole size={10} /> Your space, privately
          </span>
        </div>
        <div className="preview-body">
          <aside className="preview-sidebar">
            <div className="preview-sidebar-brand mb-5 flex items-center gap-2 text-primary">
              <Sparkles size={16} />
              <span className="font-display text-xs">Inside the app</span>
            </div>
            <div className="contents" role="tablist" aria-label="Real app screens">
              {screens.map(({ id, label, icon: Icon }) => (
                <Button
                  key={id}
                  role="tab"
                  aria-selected={screen === id}
                  aria-controls="screen-panel"
                  variant="ghost"
                  className={`preview-nav ${screen === id ? "active" : ""}`}
                  onClick={() => setScreen(id)}
                >
                  <Icon size={13} />
                  {label}
                </Button>
              ))}
            </div>
            <div className="preview-sidebar-bottom mt-auto pt-12 text-[10px] leading-relaxed text-muted-foreground">
              A little space to think.
              <br />
              No right way to start.
            </div>
          </aside>
          <div
            className="preview-main screen-main"
            id="screen-panel"
            role="tabpanel"
            aria-label={active.label}
          >
            <img
              src={active.src}
              alt={active.alt}
              width={620}
              height={755}
              className="screen-image"
            />
            <p className="screen-caption">{active.caption}</p>
          </div>
        </div>
      </div>
      <p className="preview-caption">Real screens from the beta</p>
    </>
  );
}

export function MindMap() {
  return (
    <div
      className="map-view"
      role="img"
      aria-label="Illustrative mind map connecting a creative project with energy, ideas, next steps, and personal patterns"
    >
      <svg
        className="map-lines"
        viewBox="0 0 400 210"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M200 105L80 38M200 105L320 48M200 105L92 168M200 105L312 172"
          stroke="currentColor"
          fill="none"
          strokeWidth="1"
        />
      </svg>
      <span className="map-node center">My creative world</span>
      <span className="map-node a">Little sparks</span>
      <span className="map-node b">Energy & rhythm</span>
      <span className="map-node c">A next step</span>
      <span className="map-node d">Things I’m noticing</span>
    </div>
  );
}

export function InsightPreview() {
  return (
    <div>
      <div className="flex items-center gap-2 text-xs text-primary">
        <Sparkles size={14} /> A pattern worth noticing
      </div>
      <h4 className="mt-5 font-display text-xl leading-relaxed">
        Your best ideas don’t always
        <br />
        arrive at your desk.
      </h4>
      <p className="body-copy mt-4">
        In this example, creative thoughts often follow a walk or a quiet moment. Maybe space is
        part of your process, not a distraction from it.
      </p>
      <div className="mt-5 flex items-center gap-2 text-[10px] text-success">
        <Check size={12} /> A reflection, not a prescription
      </div>
    </div>
  );
}

export function NotePreview() {
  return (
    <div>
      <div className="flex items-center justify-between text-[10px]">
        <span className="flex items-center gap-2 text-primary">
          <Feather size={13} /> A thought, untangled
        </span>
        <span className="text-muted-foreground">Personal note</span>
      </div>
      <h4 className="mt-5 font-display text-xl">Finding my creative rhythm</h4>
      <p className="body-copy mt-3">
        There’s an idea for a newsletter. There’s also a need for rest. Both can be true.
      </p>
      <div className="mt-5 border-t border-border pt-4">
        <p className="text-[10px] text-primary">One gentle next step</p>
        <p className="body-copy mt-2">
          Save three things you’d love to write about. That’s enough for today.
        </p>
      </div>
    </div>
  );
}
