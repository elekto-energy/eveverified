// ═══════════════════════════════════════════════════════════════════════════
// DEMONSTRATION BAR — first screen of the home page
//
// Governed by app/stories/WEB_RELEASE_MODEL.md §P (v1.12), §Q (v1.13) and §R (v1.14).
// One row per public demonstration, each with its data marking visible (never
// behind a click). Sits above the hero; the hero itself is not changed.
//   - Marine – Autonomous Operations (owner decision 2026-11-12), synthetic data,
//     marine.eveverified.com, live since 2026-11-12.  (§P, unchanged)
//   - Baltic – Verifiable Science (owner's wording 2026-12-03), baltic.eveverified.com,
//     public since the owner's installation runs of 2026-12-02/03.  (§Q)
//   - Geology – Evidence-bound Research (owner approval 2026-12-08), geology.eveverified.com,
//     public since the owner's publication run of 2026-12-07 (decision 68cfbdc4).  (§R)
// ═══════════════════════════════════════════════════════════════════════════

const demos = [
  {
    tag: 'New · synthetic data',
    name: 'Marine – Autonomous Operations.',
    text: 'Replay autonomous missions on a chart and follow each recorded value back to its evidence.',
    href: 'https://marine.eveverified.com/',
    cta: 'Open the demonstration',
    more: { label: 'What it shows', href: '#maritime' },
  },
  {
    // Owner's wording, 2026-12-03 (§Q2).
    tag: 'New · Scientific Research',
    name: 'Baltic – Verifiable Science.',
    text: 'Explore marine biodiversity, environmental data and molecular research through verifiable AI research workflows. Connecting scientific knowledge with future real-time sensor observations.',
    href: 'https://baltic.eveverified.com/',
    cta: 'Explore Project Baltic',
    more: null,
  },
  {
    // Wording approved by the owner, 2026-12-08 (§R2).
    tag: 'New · Geological Research',
    name: 'Geology – Evidence-bound Research.',
    text: 'Explore Swedish mineral occurrences, historical geological sources and scientific literature on one map. Each record and each quoted passage is shown with its source, down to the original page.',
    href: 'https://geology.eveverified.com/',
    cta: 'Explore EVA Geology',
    more: null,
  },
]

export default function MarineDemoBar() {
  return (
    <div className="bg-ent-bg pt-[68px]">
      <div className="border-b border-ent-border bg-ent-card">
        {demos.map((d, i) => (
          <div
            key={d.href}
            className={`mx-auto flex max-w-6xl flex-col gap-3 px-6 py-3.5 md:flex-row md:items-center md:justify-between md:gap-6 ${i ? 'border-t border-ent-border' : ''}`}
          >
            <p className="text-sm leading-relaxed text-ent-dim">
              <span className="mr-2 inline-block rounded border border-ent-border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ent-warn">
                {d.tag}
              </span>
              <span className="font-semibold text-ent-text">{d.name}</span> {d.text}
            </p>
            <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2 md:w-[21rem] md:justify-start">
              <a
                href={d.href}
                className="inline-flex items-center gap-2 rounded-lg bg-ent-verified px-4 py-2 text-sm font-bold text-[#04140d] transition-colors hover:bg-[#0ea371]"
              >
                {d.cta} <span aria-hidden="true">→</span>
              </a>
              {d.more && (
                <a href={d.more.href} className="text-sm font-semibold text-ent-accent-hi hover:text-ent-text">
                  {d.more.label}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
