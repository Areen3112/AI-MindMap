import React, { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";

// Single-file React page: Proposals AI – Templates
// Dark glassmorphism, GSAP microinteractions, responsive layout

// Types
export type TemplateCategory =
  | "All"
  | "Business Proposal"
  | "Freelancer"
  | "Marketing"
  | "Design"
  | "Agency"
  | "Custom";

export interface TemplateItem {
  id: string;
  title: string;
  category: Exclude<TemplateCategory, "All">;
  description: string;
  thumbnail: string; // data URL or URL
  tags?: string[];
}

// Helpers
const categories: TemplateCategory[] = [
  "All",
  "Business Proposal",
  "Freelancer",
  "Marketing",
  "Design",
  "Agency",
  "Custom",
];

function createGradientThumbnail(id: string, title: string): string {
  const gradId = `g_${id}`;
  const svg = `<?xml version='1.0' encoding='UTF-8'?>
  <svg xmlns='http://www.w3.org/2000/svg' width='640' height='360' viewBox='0 0 640 360'>
    <defs>
      <linearGradient id='${gradId}' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0%' stop-color='#6EE7F9'/>
        <stop offset='50%' stop-color='#7C3AED'/>
        <stop offset='100%' stop-color='#14B8A6'/>
      </linearGradient>
      <filter id='noise' x='-20%' y='-20%' width='140%' height='140%'>
        <feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/>
        <feColorMatrix type='saturate' values='0.1'/>
        <feBlend mode='overlay'/>
      </filter>
    </defs>
    <rect width='640' height='360' fill='url(#${gradId})'/>
    <rect width='640' height='360' filter='url(#noise)' opacity='0.15'/>
    <g>
      <rect x='40' y='40' rx='16' width='560' height='280' fill='rgba(255,255,255,0.12)'/>
      <rect x='40' y='40' rx='16' width='560' height='280' fill='rgba(0,0,0,0.25)'/>
      <text x='60' y='110' fill='white' font-size='28' font-family='Inter, ui-sans-serif, system-ui'>${title}</text>
      <text x='60' y='150' fill='white' opacity='0.8' font-size='14' font-family='Inter, ui-sans-serif, system-ui'>Proposals AI Template</text>
    </g>
  </svg>`;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

// Demo data
const DEMO_TEMPLATES: TemplateItem[] = [
  {
    id: "biz-proposal-classic",
    title: "Business Proposal – Classic",
    category: "Business Proposal",
    description: "Polished, executive-ready business proposal with ROI highlights and timeline.",
    thumbnail: createGradientThumbnail("biz-classic", "Business Proposal – Classic"),
    tags: ["roi", "timeline", "executive"],
  },
  {
    id: "biz-proposal-modern",
    title: "Business Proposal – Modern",
    category: "Business Proposal",
    description: "Modern gradient visuals with KPIs, budgets, and phased roadmap.",
    thumbnail: createGradientThumbnail("biz-modern", "Business Proposal – Modern"),
    tags: ["kpi", "budget", "roadmap"],
  },
  {
    id: "freelancer-studio",
    title: "Freelancer Proposal – Studio",
    category: "Freelancer",
    description: "Clean proposal for freelance gigs: scope, milestones, payment terms.",
    thumbnail: createGradientThumbnail("freelancer-studio", "Freelancer – Studio"),
    tags: ["scope", "milestones", "payments"],
  },
  {
    id: "marketing-campaign",
    title: "Marketing Campaign – Launch",
    category: "Marketing",
    description: "Go-to-market plan with channels, targeting, timeline, and budget.",
    thumbnail: createGradientThumbnail("marketing-launch", "Marketing – Launch"),
    tags: ["gtm", "channels", "budget"],
  },
  {
    id: "design-proposal",
    title: "Design Proposal – Visual Systems",
    category: "Design",
    description: "Design-first narrative with brand system, UI kit, and deliverables.",
    thumbnail: createGradientThumbnail("design-systems", "Design – Visual Systems"),
    tags: ["brand", "ui", "deliverables"],
  },
  {
    id: "agency-retainer",
    title: "Agency Retainer – Growth",
    category: "Agency",
    description: "Ongoing retainer with service tiers, SLAs, and quarterly planning.",
    thumbnail: createGradientThumbnail("agency-growth", "Agency – Growth"),
    tags: ["retainer", "sla", "planning"],
  },
  {
    id: "custom-rfp-response",
    title: "Custom RFP Response",
    category: "Custom",
    description: "Tailored response mapped to RFP, evaluation criteria, and compliance.",
    thumbnail: createGradientThumbnail("custom-rfp", "Custom – RFP"),
    tags: ["rfp", "compliance", "evaluation"],
  },
  {
    id: "marketing-influencer",
    title: "Marketing – Influencer Collab",
    category: "Marketing",
    description: "Partnership proposal with creators, deliverables, timelines, and rates.",
    thumbnail: createGradientThumbnail("marketing-influencer", "Marketing – Influencer"),
    tags: ["influencer", "deliverables", "rates"],
  },
  {
    id: "design-brand-refresh",
    title: "Design – Brand Refresh",
    category: "Design",
    description: "Brand refresh pitch with strategy, visuals, and rollout plan.",
    thumbnail: createGradientThumbnail("design-brand", "Design – Brand Refresh"),
    tags: ["brand", "rollout", "strategy"],
  },
  {
    id: "agency-ppc",
    title: "Agency – PPC Accelerator",
    category: "Agency",
    description: "Performance marketing proposal with projections and experimentation.",
    thumbnail: createGradientThumbnail("agency-ppc", "Agency – PPC"),
    tags: ["ppc", "performance", "experiments"],
  },
];

// Component
export default function TemplatesPage(): JSX.Element {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const chipsRowRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const recTrackRef = useRef<HTMLDivElement | null>(null);
  const aiButtonRef = useRef<HTMLButtonElement | null>(null);
  const modalBackdropRef = useRef<HTMLDivElement | null>(null);
  const modalContentRef = useRef<HTMLDivElement | null>(null);
  const lastOpenRectRef = useRef<DOMRect | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory>("All");
  const [allTemplates] = useState<TemplateItem[]>(DEMO_TEMPLATES);
  const [activeTemplate, setActiveTemplate] = useState<TemplateItem | null>(null);

  const filteredTemplates = useMemo(() => {
    const base = selectedCategory === "All"
      ? allTemplates
      : allTemplates.filter(t => t.category === selectedCategory);
    if (!searchQuery.trim()) return base;
    const q = searchQuery.toLowerCase();
    return base.filter(t =>
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      (t.tags || []).some(tag => tag.toLowerCase().includes(q))
    );
  }, [allTemplates, selectedCategory, searchQuery]);

  const recommended = useMemo(() => {
    // naive recommendation: pick first 8 weighted by category selection
    const pool = [...allTemplates];
    if (selectedCategory !== "All") {
      pool.sort((a, b) => (a.category === selectedCategory ? -1 : 0) - (b.category === selectedCategory ? -1 : 0));
    }
    return pool.slice(0, Math.min(8, pool.length));
  }, [allTemplates, selectedCategory]);

  // Page-level entrance + chips stagger + carousel autoplay + AI pulse
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (containerRef.current) {
        gsap.fromTo(
          containerRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }
        );
      }

      if (chipsRowRef.current) {
        const chips = chipsRowRef.current.querySelectorAll(".chip");
        gsap.from(chips, {
          opacity: 0,
          y: 8,
          duration: 0.45,
          ease: "power2.out",
          stagger: 0.06,
          delay: 0.1,
        });
      }

      if (recTrackRef.current) {
        const track = recTrackRef.current;
        // Start at x:0 and move left continuously
        const width = track.scrollWidth / 2; // because we render duplicated content
        gsap.set(track, { x: 0 });
        gsap.to(track, {
          x: -width,
          duration: 28,
          ease: "none",
          repeat: -1,
          modifiers: {
            x: (x: string) => {
              const nx = parseFloat(x);
              const mod = nx % width;
              return `${mod}`;
            },
          },
        });
      }

      if (aiButtonRef.current) {
        gsap.to(aiButtonRef.current, {
          scale: 1.04,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        });
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  // Animate list on filter/search change
  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".template-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 8, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "power2.out", stagger: 0.04 }
    );
  }, [selectedCategory, searchQuery]);

  // Search focus glow
  useEffect(() => {
    const el = searchRef.current;
    if (!el) return;
    const onFocus = () => {
      gsap.to(el, { boxShadow: "0 0 0 3px rgba(124, 58, 237, 0.35)", duration: 0.25, ease: "power2.out" });
    };
    const onBlur = () => {
      gsap.to(el, { boxShadow: "0 0 0 0 rgba(0,0,0,0)", duration: 0.25, ease: "power2.out" });
    };
    el.addEventListener("focus", onFocus);
    el.addEventListener("blur", onBlur);
    return () => {
      el.removeEventListener("focus", onFocus);
      el.removeEventListener("blur", onBlur);
    };
  }, []);

  // Modal open animation (FLIP from the clicked card)
  useEffect(() => {
    const backdrop = modalBackdropRef.current;
    const content = modalContentRef.current;
    if (!backdrop || !content) return;
    if (activeTemplate) {
      gsap.set(backdrop, { pointerEvents: "auto" });
      const tl = gsap.timeline();
      tl.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.out" });
      const originRect = lastOpenRectRef.current;
      const toRect = content.getBoundingClientRect();
      if (originRect) {
        const scaleX = originRect.width / toRect.width;
        const scaleY = originRect.height / toRect.height;
        const x = originRect.left - toRect.left;
        const y = originRect.top - toRect.top;
        gsap.set(content, { transformOrigin: "top left" });
        tl.fromTo(
          content,
          { x, y, scaleX, scaleY, opacity: 1 },
          { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.45, ease: "power3.out" },
          "<"
        );
      } else {
        tl.fromTo(
          content,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" },
          "<"
        );
      }
    }
  }, [activeTemplate]);

  const onChipHover = (el: HTMLButtonElement | null, enter: boolean) => {
    if (!el) return;
    gsap.to(el, {
      scale: enter ? 1.08 : 1,
      duration: 0.2,
      ease: "power2.out",
      boxShadow: enter ? "0 0 24px rgba(124,58,237,0.35)" : "0 0 0 rgba(0,0,0,0)",
    });
  };

  const onOpenTemplate = (tpl: TemplateItem, originEl?: HTMLElement | null) => {
    lastOpenRectRef.current = originEl?.getBoundingClientRect() ?? null;
    setActiveTemplate(tpl);
  };

  const animateClose = () => {
    const backdrop = modalBackdropRef.current;
    const content = modalContentRef.current;
    if (!backdrop || !content) {
      setActiveTemplate(null);
      return;
    }
    const originRect = lastOpenRectRef.current;
    const fromRect = content.getBoundingClientRect();
    if (originRect) {
      const scaleX = originRect.width / fromRect.width;
      const scaleY = originRect.height / fromRect.height;
      const x = originRect.left - fromRect.left;
      const y = originRect.top - fromRect.top;
      gsap.timeline()
        .to(content, { x, y, scaleX, scaleY, duration: 0.35, ease: "power3.in" })
        .to(backdrop, { opacity: 0, duration: 0.25, ease: "power1.in", onComplete: () => {
          gsap.set(backdrop, { pointerEvents: "none" });
          setActiveTemplate(null);
        } }, "<");
    } else {
      gsap.timeline()
        .to(content, { opacity: 0, scale: 0.96, duration: 0.25, ease: "power2.in" })
        .to(backdrop, { opacity: 0, duration: 0.2, ease: "power1.in", onComplete: () => {
          gsap.set(backdrop, { pointerEvents: "none" });
          setActiveTemplate(null);
        } });
    }
  };

  const onCloseModal = () => animateClose();

  return (
    <div ref={containerRef} className="templates-root">
      {/* Embedded styles to keep single-file */}
      <style>{globalStyles}</style>

      <header className="header">
        <div className="header-top">
          <div className="titles">
            <h1 className="title">AI Templates</h1>
            <p className="subtitle">Choose from ready-made templates and customize in seconds.</p>
          </div>
          <div className="search-wrap">
            <input
              ref={searchRef}
              type="text"
              className="search-input"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div ref={chipsRowRef} className="chips-row">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`chip ${selectedCategory === cat ? "active" : ""}`}
              onMouseEnter={(e) => onChipHover(e.currentTarget, true)}
              onMouseLeave={(e) => onChipHover(e.currentTarget, false)}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Recommendation carousel */}
      {recommended.length > 0 && (
        <section className="recommended">
          <div className="section-header">
            <h2 className="section-title">Recommended for You</h2>
          </div>
          <div className="carousel">
            <div ref={recTrackRef} className="carousel-track">
              {[...recommended, ...recommended].map((tpl, idx) => (
                <div key={`${tpl.id}-${idx}`} className="reco-card">
                  <div className="reco-thumb" style={{ backgroundImage: `url(${tpl.thumbnail})` }} />
                  <div className="reco-meta">
                    <div className="reco-title">{tpl.title}</div>
                    <div className="reco-cat">{tpl.category}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Templates grid or empty state */}
      {filteredTemplates.length > 0 ? (
        <section className="gallery">
          <div ref={gridRef} className="grid">
            {filteredTemplates.map((tpl) => (
              <TemplateCard key={tpl.id} tpl={tpl} onOpen={(el) => onOpenTemplate(tpl, el)} />
            ))}
          </div>
        </section>
      ) : (
        <section className="empty">
          <div className="empty-illustration" aria-hidden="true">
            {/* Simple AI orb illustration */}
            <svg width="200" height="200" viewBox="0 0 200 200">
              <defs>
                <radialGradient id="orb" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#6EE7F9" />
                  <stop offset="60%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#0F172A" />
                </radialGradient>
              </defs>
              <circle cx="100" cy="100" r="80" fill="url(#orb)" />
              <circle cx="80" cy="90" r="8" fill="#fff" opacity="0.9" />
              <circle cx="120" cy="90" r="8" fill="#fff" opacity="0.9" />
              <rect x="75" y="120" width="50" height="10" rx="5" fill="#fff" opacity="0.7" />
            </svg>
          </div>
          <h3 className="empty-title">No templates yet — ask our AI to generate one for your business.</h3>
          <button ref={aiButtonRef} className="primary-btn">Generate Template with AI</button>
        </section>
      )}

      {/* Modal */}
      <div ref={modalBackdropRef} className="modal-backdrop" onClick={onCloseModal}>
        <div ref={modalContentRef} className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
          {activeTemplate && (
            <div className="modal-inner">
              <div className="modal-media" style={{ backgroundImage: `url(${activeTemplate.thumbnail})` }} />
              <div className="modal-body">
                <div className="modal-title">{activeTemplate.title}</div>
                <div className="modal-sub">Category: {activeTemplate.category}</div>
                <p className="modal-desc">{activeTemplate.description}</p>
                <div className="modal-actions">
                  <button className="secondary-btn" onClick={onCloseModal}>Close</button>
                  <button className="primary-btn">Use This Template</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TemplateCard({ tpl, onOpen }: { tpl: TemplateItem; onOpen: (originEl: HTMLElement) => void }): JSX.Element {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const useBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    const useBtn = useBtnRef.current;
    if (!el) return;

    const enter = () => {
      gsap.to(el, { scale: 1.05, duration: 0.25, ease: "power3.out" });
      if (useBtn) gsap.to(useBtn, { y: 0, opacity: 1, duration: 0.28, ease: "power3.out" });
    };
    const leave = () => {
      gsap.to(el, { scale: 1, duration: 0.25, ease: "power2.out" });
      if (useBtn) gsap.to(useBtn, { y: 12, opacity: 0, duration: 0.25, ease: "power2.out" });
      gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.3, ease: "power2.out" });
    };
    const move = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * 10; // -5..5
      const rotateX = (0.5 - py) * 8; // -4..4
      gsap.to(el, { rotateX, rotateY, transformPerspective: 800, transformOrigin: "center", duration: 0.2, ease: "power2.out" });
    };
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    el.addEventListener("mousemove", move);
    return () => {
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
      el.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <div ref={cardRef} className="template-card">
      <div className="card-thumb" style={{ backgroundImage: `url(${tpl.thumbnail})` }} />
      <div className="card-body">
        <div className="card-title">{tpl.title}</div>
        <div className="card-desc">{tpl.description}</div>
        <div className="card-actions">
          <button className="secondary-btn" onClick={() => cardRef.current && onOpen(cardRef.current)}>Preview</button>
          <button ref={useBtnRef} className="primary-btn use-action" onClick={() => cardRef.current && onOpen(cardRef.current)}>
            Use Template
          </button>
        </div>
      </div>
    </div>
  );
}

// Styles (CSS-in-TS string) – dark, glassy, gradient accents
const globalStyles = `
:root {
  --bg: #0b0f1a;
  --bg-elev: rgba(255,255,255,0.06);
  --glass: rgba(255, 255, 255, 0.06);
  --glass-strong: rgba(255, 255, 255, 0.12);
  --border: rgba(255, 255, 255, 0.12);
  --text: #e5e7eb;
  --text-dim: #a1a1aa;
  --accent-1: #6EE7F9; /* teal */
  --accent-2: #7C3AED; /* violet */
  --accent-3: #14B8A6; /* green/teal */
}

* { box-sizing: border-box; }

.templates-root {
  position: relative;
  min-height: 100vh;
  padding: 32px 24px 64px;
  color: var(--text);
  background:
    radial-gradient(1200px 800px at 80% -20%, rgba(124,58,237,0.25), transparent 60%),
    radial-gradient(900px 600px at -10% 20%, rgba(20,184,166,0.20), transparent 55%),
    radial-gradient(800px 500px at 50% 120%, rgba(110,231,249,0.15), transparent 60%),
    #0b0f1a;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji";
}

.header {
  max-width: 1200px;
  margin: 0 auto 24px;
}

.header-top { display: flex; gap: 16px; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; }

.titles { display: flex; flex-direction: column; gap: 8px; }

.title {
  margin: 0;
  font-size: clamp(28px, 5vw, 48px);
  font-weight: 800;
  letter-spacing: -0.02em;
  background: linear-gradient(90deg, #e5e7eb, #a78bfa 50%, #6EE7F9 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  text-shadow: 0 0 16px rgba(124,58,237,0.25);
}

.subtitle { margin: 0; color: var(--text-dim); font-size: 14px; }

.search-wrap { width: 100%; max-width: 420px; position: relative; }
.search-input {
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid var(--border);
  outline: none;
  color: var(--text);
  background: linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.03));
  backdrop-filter: blur(8px);
  transition: background 0.2s ease;
}
.search-input::placeholder { color: #8b8b93; }
.search-input:focus { background: rgba(255,255,255,0.08); }

.chips-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 16px; }
.chip {
  position: relative;
  padding: 8px 12px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
  color: var(--text);
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
}
.chip.active {
  background: linear-gradient(90deg, rgba(124,58,237,0.35), rgba(110,231,249,0.25));
  border-color: rgba(124,58,237,0.5);
}

.section-header { max-width: 1200px; margin: 20px auto 8px; padding: 0 2px; }
.section-title { margin: 0; font-weight: 700; letter-spacing: -0.01em; font-size: 18px; color: #c4b5fd; }

.recommended { max-width: 1200px; margin: 0 auto 24px; }
.carousel { position: relative; overflow: hidden; border-radius: 16px; border: 1px solid var(--border); background: rgba(255,255,255,0.04); }
.carousel-track { display: flex; gap: 12px; padding: 12px; will-change: transform; }
.reco-card {
  min-width: 260px;
  display: grid;
  grid-template-rows: 140px auto;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03));
  overflow: hidden;
  transition: box-shadow 0.2s ease;
}
.reco-card:hover { box-shadow: 0 0 24px rgba(110,231,249,0.2); }
.reco-thumb { background-size: cover; background-position: center; }
.reco-meta { padding: 10px 12px; display: flex; flex-direction: column; gap: 4px; }
.reco-title { font-size: 14px; font-weight: 600; }
.reco-cat { font-size: 12px; color: var(--text-dim); }

.gallery { max-width: 1200px; margin: 0 auto; }
.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 16px;
}
@media (max-width: 520px) {
  .grid { grid-template-columns: repeat(6, 1fr); }
}
@media (min-width: 521px) and (max-width: 900px) {
  .grid { grid-template-columns: repeat(8, 1fr); }
}

.template-card {
  grid-column: span 4;
  display: grid;
  grid-template-rows: 180px auto;
  border-radius: 18px;
  border: 1px solid var(--border);
  background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03));
  overflow: hidden;
  transform-style: preserve-3d;
  will-change: transform;
  box-shadow: 0 10px 24px rgba(0,0,0,0.3);
}
@media (max-width: 900px) { .template-card { grid-column: span 8; } }
@media (max-width: 520px) { .template-card { grid-column: span 6; } }

.card-thumb { background-size: cover; background-position: center; }
.card-body { display: grid; gap: 10px; padding: 14px; }
.card-title { font-weight: 700; letter-spacing: -0.01em; }
.card-desc { color: var(--text-dim); font-size: 13px; line-height: 1.35; }
.card-actions { display: flex; gap: 8px; justify-content: space-between; align-items: center; margin-top: 6px; }

.primary-btn, .secondary-btn {
  appearance: none;
  border: 0;
  border-radius: 12px;
  padding: 10px 12px;
  cursor: pointer;
  font-weight: 600;
}
.secondary-btn {
  background: rgba(255,255,255,0.06);
  border: 1px solid var(--border);
  color: var(--text);
}
.primary-btn {
  color: #0b0f1a;
  background: linear-gradient(90deg, var(--accent-2), var(--accent-1), var(--accent-3));
  background-size: 200% 100%;
  animation: hue 8s linear infinite;
}
@keyframes hue { 0% { filter: hue-rotate(0deg) } 100% { filter: hue-rotate(360deg) } }

.use-action { transform: translateY(12px); opacity: 0; }

.empty { max-width: 880px; margin: 28px auto; text-align: center; display: grid; gap: 18px; padding: 28px; border: 1px solid var(--border); border-radius: 18px; background: rgba(255,255,255,0.04); }
.empty-title { margin: 0; color: var(--text-dim); }
.empty-illustration { margin: 0 auto; filter: drop-shadow(0 10px 40px rgba(124,58,237,0.35)); }

.modal-backdrop {
  position: fixed; inset: 0; background: rgba(2,6,23,0.6);
  display: grid; place-items: center; z-index: 50; opacity: 0; pointer-events: none;
  backdrop-filter: blur(10px);
}
.modal {
  width: min(100%, 1040px);
  max-height: 86vh;
  border-radius: 18px; overflow: hidden;
  border: 1px solid var(--border);
  background: rgba(255,255,255,0.08);
  display: grid; grid-template-columns: 1fr; grid-auto-rows: auto;
}
.modal-inner { display: grid; grid-template-columns: 1.2fr 1fr; }
@media (max-width: 900px) { .modal-inner { grid-template-columns: 1fr; } }
.modal-media { min-height: 320px; background-size: cover; background-position: center; }
.modal-body { padding: 18px; display: grid; gap: 10px; }
.modal-title { font-size: 22px; font-weight: 800; letter-spacing: -0.02em; }
.modal-sub { color: var(--text-dim); font-size: 12px; }
.modal-desc { color: var(--text); font-size: 14px; line-height: 1.5; }
.modal-actions { margin-top: 8px; display: flex; gap: 10px; justify-content: flex-end; }
`;
