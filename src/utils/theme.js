export const theme = {
  colors: {
    bg: '#0d0a07',
    bgCard: '#1a1510',
    bgCardHover: '#221c12',
    bgDeep: '#080604',
    bgOverlay: 'rgba(0,0,0,0.75)',
    gold: '#e0bd4a',
    goldLight: '#f0d070',
    goldDim: '#a08830',
    goldFaint: 'rgba(224,189,74,0.12)',
    text: '#d4c5a0',
    textMuted: '#7a6a50',
    textFaint: '#4a3d28',
    border: '#3d3020',
    borderLight: '#5a4830',
    ring1: '#c85030',   // ember — New / daily
    ring2: '#e0bd4a',   // gold  — Consolidating / 3×wk
    ring3: '#38a86c',   // jade  — Established / weekly
    starFill: '#e0bd4a',
    starEmpty: '#3d3020',
    danger: '#b03030',
    success: '#38a86c',
  },
  fonts: {
    heading: "'Cinzel', Georgia, serif",
    arabic: "'Amiri', Georgia, serif",
    body: "Georgia, 'Times New Roman', serif",
    mono: "'Courier New', monospace",
  },
  rings: {
    0: { label: 'Unassigned', color: '#7a6a50', bg: 'rgba(122,106,80,0.15)', desc: 'Not yet started' },
    1: { label: 'Ring 1 — New', color: '#c85030', bg: 'rgba(200,80,48,0.15)', desc: 'Review daily' },
    2: { label: 'Ring 2 — Consolidating', color: '#e0bd4a', bg: 'rgba(224,189,74,0.15)', desc: 'Review 3× per week' },
    3: { label: 'Ring 3 — Established', color: '#38a86c', bg: 'rgba(56,168,108,0.15)', desc: 'Review weekly' },
  },
}

export default theme
