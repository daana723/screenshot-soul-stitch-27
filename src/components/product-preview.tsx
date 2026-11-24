import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Feather,
  GitBranch,
  Lightbulb,
  LockKeyhole,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export type PreviewMode = "notes" | "map" | "insights";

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

export function ProductPreview() {
  const [mode, setMode] = useState<PreviewMode>("notes");
  const tabs = [
    { id: "notes" as const, label: "My thoughts", icon: Feather },
    { id: "map" as const, label: "Mind map", icon: GitBranch },
    { id: "insights" as const, label: "Insights", icon: Sparkles },
  ];
  return (
    <>
      <div className="product-preview">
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
              <span className="font-display text-xs">Your thinking space</span>
            </div>
            <div className="contents" role="tablist" aria-label="Product preview views">
              {tabs.map(({ id, label, icon: Icon }) => (
                <Button
                  key={id}
                  role="tab"
                  aria-selected={mode === id}
                  aria-controls="preview-panel"
                  variant="ghost"
                  className={`preview-nav ${mode === id ? "active" : ""}`}
                  onClick={() => setMode(id)}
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
            className="preview-main"
            id="preview-panel"
            role="tabpanel"
            aria-label={tabs.find((tab) => tab.id === mode)?.label}
          >
            {mode === "notes" ? (
              <>
                <h3 className="preview-greeting">A softer place to land.</h3>
                <p className="preview-sub">All the thoughts. None of the pressure.</p>
                <div className="note-area">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-primary">What’s on your mind?</span>
                    <Feather size={13} className="text-muted-foreground" />
                  </div>
                  <p>
                    i have so many ideas for the newsletter but i keep getting stuck on where to
                    start. maybe i just need to go for a walk first. also that thing about creative
                    energy…
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-[9px] text-muted-foreground">
                    <Check size={11} /> Room for the unfinished thoughts
                  </div>
                </div>
                <div className="insight-row">
                  <Lightbulb size={17} className="mt-1 shrink-0 text-primary" />
                  <div>
                    <h4 className="text-xs">There’s a thread here.</h4>
                    <p>
                      You’re exploring the connection between space, energy, and your creative work.
                    </p>
                  </div>
                  <ArrowUpRight size={14} className="ml-auto shrink-0 text-muted-foreground" />
                </div>
              </>
            ) : mode === "map" ? (
              <>
                <h3 className="preview-greeting">It’s all connected.</h3>
                <p className="preview-sub">Your thoughts don’t have to move in a straight line.</p>
                <div className="mt-6">
                  <MindMap />
                </div>
              </>
            ) : (
              <>
                <h3 className="preview-greeting">Getting to know your rhythm.</h3>
                <p className="preview-sub">Small observations. A little more self-understanding.</p>
                <div className="note-area">
                  <InsightPreview />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      <p className="preview-caption">Illustrative product preview</p>
    </>
  );
}
