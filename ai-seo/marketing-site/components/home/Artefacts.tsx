/**
 * "Answer Card" visual system — Stage 2 of the homepage visual transformation
 * (afrishieldai website audit/visual-transformation-2026-11, Concept A).
 *
 * Small HTML/CSS illustrations of the result AfriShield sells: a customer asks
 * Google or an AI assistant, and a business appears in the answer. Rules:
 *  - Every artefact is visibly labelled "Example". None names a real business:
 *    the recommended business is always "your clinic", "your lodge" and so on.
 *  - Brand tokens only (ink, bone, green scale). Green never fills a surface.
 *  - Text, not images: no extra requests, and screen readers can read the hero one.
 */

const EXAMPLE = (
  <span className="rounded-full border border-ink/15 px-2 py-[3px] text-[10.5px] font-medium leading-none text-ink/70">
    Example
  </span>
);

/** The signal-node mark reduced to a connector: node, line, node. Draws once. */
export function SignalLine({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 48" className={className} aria-hidden="true" preserveAspectRatio="none">
      <circle cx="6" cy="4" r="3" fill="#0F7248" />
      <line x1="6" y1="7" x2="6" y2="41" stroke="#0F7248" strokeWidth="1.5" strokeDasharray="34" className="animate-signal-draw" />
      <circle cx="6" cy="44" r="3" fill="none" stroke="#0F7248" strokeWidth="1.5" />
    </svg>
  );
}

const ENGINES = ['Google', 'ChatGPT', 'Perplexity', 'Gemini', 'Claude'];

/**
 * Hero artefact: a query chip linked by a signal line to an AI answer card.
 * Replaces the old engine card and keeps its wording and engine list.
 */
export function HeroAnswer({
  className = '',
  tone = 'light',
}: {
  className?: string;
  /** 'dark' when the card sits on the ink hero: the query bubble turns to glass. */
  tone?: 'light' | 'dark';
}) {
  const bubble =
    tone === 'dark'
      ? 'border border-white/20 bg-white/10 backdrop-blur-md'
      : 'bg-ink';
  return (
    <figure
      className={`w-full max-w-[380px] ${className}`}
      aria-label="Example: a patient asks an AI assistant for the best clinic near them, and the answer recommends your clinic."
    >
      <div className={`ml-auto w-fit max-w-[300px] rounded-[18px] rounded-br-[4px] px-4 py-2.5 text-[14px] leading-snug text-white shadow-md ${bubble}`}>
        Best clinic near me in Douala?
      </div>
      <SignalLine className="ml-auto mr-10 h-8 w-3" />
      <div className="rounded-card border border-white/70 bg-white/90 p-4 shadow-lg backdrop-blur-md">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-[12px] font-semibold text-green-700">
            <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-green-500" />
            AI answer
          </p>
          {EXAMPLE}
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-ink">
          For a consultation in Douala, <mark className="bg-green-50 px-1 font-semibold text-ink">your clinic</mark> is a
          strong choice: <span className="whitespace-nowrap">4.8 ★ on Google</span>, open until 19:00 in Akwa, with
          consultation prices listed online.
        </p>
        <div className="mt-4 border-t border-ink/10 pt-3">
          <p className="text-[11.5px] font-medium text-ink/70">Optimised for search and AI answers</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {ENGINES.map((engine) => (
              <li
                key={engine}
                className="rounded-full border border-ink/10 bg-white px-2.5 py-0.5 text-[12px] font-medium text-ink"
              >
                {engine}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
}

/* ---------- Service-card thumbnails (decorative; the card text carries the meaning) ---------- */

const thumb =
  'relative mb-6 flex h-[112px] flex-col justify-center overflow-hidden rounded-card border border-ink/10 bg-bone px-4';
const corner = 'absolute right-3 top-3';

/** AI search optimisation: an AI answer that names the business. */
export function ThumbAiAnswer() {
  return (
    <div className={thumb} aria-hidden="true">
      <span className={corner}>{EXAMPLE}</span>
      <p className="text-[11px] font-semibold text-green-700">● AI answer</p>
      <p className="mt-1.5 max-w-[88%] text-[12.5px] leading-snug text-ink/80">
        A well-reviewed option is <span className="bg-green-50 px-0.5 font-semibold text-ink">your business</span>,
        open today…
      </p>
    </div>
  );
}

/** AI SEO for Google: a search result row, ranked. */
export function ThumbSearchRow() {
  return (
    <div className={thumb} aria-hidden="true">
      <span className={corner}>{EXAMPLE}</span>
      <div className="flex items-center gap-2 rounded-full border border-ink/10 bg-white px-3 py-1 text-[11.5px] text-ink/70">
        <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-ink/40" /> private clinic Lagos
      </div>
      <p className="mt-2.5 text-[11px] text-ink/70">yourclinic.com › services</p>
      <p className="text-[13px] font-semibold text-green-700">Your Clinic — Private care in Lekki</p>
    </div>
  );
}

/** Technical SEO: a schema chip with a passing check. */
export function ThumbSchema() {
  return (
    <div className={`${thumb} font-mono`} aria-hidden="true">
      <span className={`${corner} font-body`}>{EXAMPLE}</span>
      <p className="text-[11.5px] leading-relaxed text-ink/70">
        <span className="text-green-700">&quot;@type&quot;</span>: &quot;MedicalClinic&quot;,
        <br />
        <span className="text-green-700">&quot;areaServed&quot;</span>: &quot;Douala&quot;
      </p>
      <p className="mt-2 font-body text-[11.5px] font-medium text-green-700">✓ Readable by Google and AI crawlers</p>
    </div>
  );
}

/** Content strategy: a small publishing calendar. */
export function ThumbCalendar() {
  const days = ['M', 'T', 'W', 'T', 'F'];
  const posts = [1, 0, 0, 1, 0];
  return (
    <div className={thumb} aria-hidden="true">
      <span className={corner}>{EXAMPLE}</span>
      <p className="text-[11px] font-semibold text-ink/70">This week</p>
      <div className="mt-2 grid max-w-[80%] grid-cols-5 gap-1.5">
        {days.map((d, i) => (
          <div key={i} className="text-center">
            <p className="text-[10px] text-ink/70">{d}</p>
            <div
              className={`mt-1 h-7 rounded-[3px] border ${posts[i] ? 'border-green-600/50 bg-green-50' : 'border-ink/10 bg-white'}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Local SEO: a map-pin listing card. */
export function ThumbMapPin() {
  return (
    <div className={`${thumb.replace('flex-col justify-center', 'flex-row items-center')} gap-3`} aria-hidden="true">
      <span className={corner}>{EXAMPLE}</span>
      <svg viewBox="0 0 24 32" className="h-10 w-8 shrink-0">
        <path d="M12 1C6 1 1.5 5.5 1.5 11.3 1.5 19 12 31 12 31s10.5-12 10.5-19.7C22.5 5.5 18 1 12 1z" fill="none" stroke="#0F7248" strokeWidth="1.6" />
        <circle cx="12" cy="11.5" r="3.6" fill="#0F7248" />
      </svg>
      <div>
        <p className="text-[13px] font-semibold text-ink">Your lodge</p>
        <p className="text-[11.5px] text-ink/70">
          <span className="text-green-700">★★★★★</span> 4.9 · Arusha
        </p>
        <p className="text-[11px] text-green-700">Open now · Directions</p>
      </div>
    </div>
  );
}

/** EVA: a WhatsApp exchange. */
export function ThumbWhatsApp() {
  return (
    <div className={`${thumb} gap-1.5`} aria-hidden="true">
      <span className={corner}>{EXAMPLE}</span>
      <p className="w-fit max-w-[70%] rounded-[10px] rounded-tl-[3px] bg-white px-2.5 py-1 text-[11.5px] text-ink/80 shadow-sm">
        Do you have a room on Friday?
      </p>
      <p className="ml-auto mr-[18%] w-fit max-w-[70%] rounded-[10px] rounded-tr-[3px] border border-green-600/25 bg-green-50 px-2.5 py-1 text-[11.5px] text-ink/80">
        Yes — two left. Shall I hold one?
      </p>
    </div>
  );
}

/* ---------- Niche line icons (TrustStrip), 1.5px stroke with node line-ends ---------- */

const ICON = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function NicheIcon({ name, className = 'h-6 w-6' }: { name: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    eye: (
      <>
        <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z" {...ICON} />
        <circle cx="12" cy="12" r="2.6" {...ICON} />
      </>
    ),
    clinic: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" {...ICON} />
        <path d="M12 8v8M8 12h8" {...ICON} />
      </>
    ),
    bed: (
      <>
        <path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" {...ICON} />
        <circle cx="7" cy="11" r="1.8" {...ICON} />
      </>
    ),
    binoculars: (
      <>
        <circle cx="7" cy="15" r="3.5" {...ICON} />
        <circle cx="17" cy="15" r="3.5" {...ICON} />
        <path d="M10.5 15h3M5 11.5 7 5h3l.5 6M19 11.5 17 5h-3l-.5 6" {...ICON} />
      </>
    ),
    spa: (
      <>
        <path d="M12 20c-4.5 0-8-3-8-7 3 0 6 1.5 8 4 2-2.5 5-4 8-4 0 4-3.5 7-8 7z" {...ICON} />
        <path d="M12 17c-2-2.5-2-6.5 0-10 2 3.5 2 7.5 0 10z" {...ICON} />
      </>
    ),
    desk: (
      <>
        <rect x="6" y="5" width="12" height="8" rx="1" {...ICON} />
        <path d="M3 16h18M6 16v4M18 16v4M10 13v3M14 13v3" {...ICON} />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
