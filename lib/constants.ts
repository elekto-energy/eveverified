// ═══════════════════════════════════════════════════════════════════════════
// MATHEMATICAL CONSTANTS & UTILITIES
// Euler's number (e) used for visual design and spacing calculations
// ═══════════════════════════════════════════════════════════════════════════

// Euler's number - the base of natural logarithms
export const E = 2.718281828459045

// First 100 digits of e (after decimal point)
export const E_DIGITS = '7182818284590452353602874713527950288419716939937510582097494459230781640628620899862803482534211706'

// Golden ratio (φ) - for proportional design
export const PHI = 1.618033988749895

// π for circular calculations
export const PI = 3.141592653589793

/**
 * Generate spacing based on Euler's number
 * @param multiplier - The multiplier for e
 * @returns Spacing value in rem
 */
export const eSpace = (multiplier: number): string => {
  return `${(E * multiplier).toFixed(2)}rem`
}

/**
 * Get a specific digit from e
 * @param index - The index of the digit
 * @returns The digit at that position
 */
export const getEDigit = (index: number): number => {
  return parseInt(E_DIGITS[index % E_DIGITS.length])
}

/**
 * Generate particle positions based on e digits
 * @param count - Number of particles
 * @param baseRadius - Base radius for particle placement
 * @returns Array of particle configurations
 */
export const generateEParticles = (count: number, baseRadius: number = 60) => {
  return E_DIGITS.slice(0, count).split('').map((digit, i) => {
    const d = parseInt(digit)
    const angle = (i / count) * Math.PI * 2
    const radius = baseRadius + d * 12
    return {
      id: i,
      digit: d,
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      size: 2 + d * 0.4,
      opacity: 0.3 + d * 0.06,
      delay: i * 0.02
    }
  })
}

// Navigation items — trimmed for the marketing surface.
// Primary buying paths up front; deeper architecture/ecosystem under "More".
//
// 2026-08-24: the flagship slot is the GOVERNED ACTION PROOF, not the
// pre-action API page. A visitor arriving on the API page lands in a synthetic
// sandbox and has no obvious way onward to the demonstration that actually
// carries the claim. Pre-Action API moves under "More": it explains a
// mechanism, and a mechanism is not the proof.
export const navItems = [
  { name: 'Platform', href: '/#products' },
  { name: 'Governed Action Proof', href: 'https://grc.eveverified.com/chain/governed-action' },
  { name: 'GRC', href: 'https://grc.eveverified.com' },
  { name: 'Verify', href: 'https://verify.eveverified.com' },
  { name: 'Services', href: '/services' },
  // §P (v1.12) / §Q (v1.13): one durable menu area for EVE's applications. Owner
  // 2026-12-03: label "Applications"; Marine and Baltic are two equal applications.
  // Further applications are added only when demonstrated and approved.
  {
    name: 'Applications',
    href: 'https://marine.eveverified.com/',
    children: [
      { name: 'Marine – Autonomous Operations', href: 'https://marine.eveverified.com/' },
      // §Q (v1.13): owner 2026-12-03 - Baltic next to Marine.
      { name: 'Baltic – Verifiable Science', href: 'https://baltic.eveverified.com/' },
      // §R (v1.14): owner 2026-12-08 - Geology as the third application.
      { name: 'Geology – Evidence-bound Research', href: 'https://geology.eveverified.com/' },
      { name: 'For maritime teams', href: '/#maritime' },
    ]
  },
  {
    name: 'More',
    href: '/about/what-is-eve',
    children: [
      { name: 'What is EVE?', href: '/about/what-is-eve' },
      { name: 'EVE Verified Lab', href: '/services#lab' },
      { name: 'Insights', href: '/insights' },
      { name: 'Pre-Action API', href: 'https://grc.eveverified.com/chain/pre-action' },
      { name: 'Architecture', href: '/#how-it-works' },
      { name: 'Control Chain', href: '/control-chain' },
      { name: 'ComplieDocs', href: 'https://compliedocs.com' },
      { name: 'ASK Research', href: 'https://research.eveverified.com' },
      { name: 'Stories', href: '/stories/accountability' },
      { name: 'Company', href: '/about/company' },
      { name: 'Pilot Partnerships', href: '/services#pilot-partnerships' },
    ]
  },
]

// Color palette
export const colors = {
  green: '#00ff88',
  greenDim: 'rgba(0, 255, 136, 0.25)',
  cyan: '#00d4ff',
  orange: '#ff6b00',
  purple: '#a855f7',
  dark: '#0a0a0a',
  darker: '#050505',
} as const
