// Schematic drawings of the Simple Car Van for the configurator.
// Visualization only: proportions follow the approved reference board
// (~3,900 mm long, ~1,800 mm tall, short nose, upright glasshouse, two
// sliding doors). Not CAD and not dimensionally certified.

export const EXTERIOR = [
  { id: 'porcelain', name: 'Porcelain', hex: '#E8E2D3', trim: '#2F3133', note: 'Standard' },
  { id: 'sage', name: 'Sage', hex: '#A7B596', trim: '#2F3133' },
  { id: 'bluefog', name: 'Bluefog', hex: '#7F9AAE', trim: '#2F3133' },
  { id: 'graphite', name: 'Graphite', hex: '#4B4E51', trim: '#1E1F20' },
  { id: 'terracotta', name: 'Terracotta', hex: '#DD5A2B', trim: '#2F3133' },
];

export const INTERIOR = [
  { id: 'lightgray', name: 'Light Gray', hex: '#B9B7B1', note: 'Woven, washable' },
  { id: 'charcoal', name: 'Charcoal', hex: '#57585A', note: 'Durable weave' },
  { id: 'sand', name: 'Sand', hex: '#C9B08A', note: 'Warm weave' },
  { id: 'allweather', name: 'All-Weather', hex: '#3B3F42', note: 'Wipe-clean vinyl' },
];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function wheel(cx, cy) {
  const holes = Array.from({ length: 5 }, (_, i) => {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    return `<circle cx="${(cx + Math.cos(a) * 21).toFixed(1)}" cy="${(cy + Math.sin(a) * 21).toFixed(1)}" r="5" fill="#9A9A96"/>`;
  }).join('');
  return `<g><circle cx="${cx}" cy="${cy}" r="58" fill="#1B1B1B"/><circle cx="${cx}" cy="${cy}" r="40" fill="#D8D7D2"/>
    <circle cx="${cx}" cy="${cy}" r="40" fill="none" stroke="#B8B7B2" stroke-width="2"/>${holes}<circle cx="${cx}" cy="${cy}" r="8" fill="#8E8E8A"/></g>`;
}

/** Side elevation. Front faces left. */
export function sideElevation({ color, battery = 'sr', title = 'Simple Car Van side elevation' }) {
  const c = EXTERIOR.find((x) => x.id === color) || EXTERIOR[0];
  const body = c.hex;
  const trim = c.trim;
  const glass = '#2A3138';
  const fw = 150, rw = 648, gy = 392, wy = gy - 58;
  return `<svg viewBox="0 0 800 420" role="img" aria-labelledby="vt vd" xmlns="http://www.w3.org/2000/svg">
  <title id="vt">${esc(title)}</title>
  <desc id="vd">Schematic side view in ${esc(c.name)}. Visualization only, not engineering CAD.</desc>
  <ellipse cx="400" cy="${gy + 6}" rx="390" ry="8" fill="#000" opacity="0.08"/>
  <!-- body shell -->
  <path d="M30 348 L26 232 Q26 196 62 190 L112 182 Q122 180 128 170 L178 72 Q188 50 214 50 L738 46 Q776 46 778 82 L782 344 Q782 360 766 360 L712 360 A66 66 0 0 0 584 360 L214 360 A66 66 0 0 0 86 360 L46 360 Q30 360 30 348 Z" fill="${body}" stroke="rgba(0,0,0,.28)" stroke-width="1.5"/>
  <!-- roof rails -->
  <rect x="240" y="38" width="470" height="7" rx="3" fill="${trim}"/>
  <rect x="270" y="44" width="10" height="5" fill="${trim}"/><rect x="680" y="44" width="10" height="5" fill="${trim}"/>
  <!-- glasshouse -->
  <path d="M128 178 L182 70 Q186 62 196 62 L300 61 L300 180 Z" fill="${glass}"/>
  <path d="M312 61 L470 60 L470 180 L312 180 Z" fill="${glass}"/>
  <path d="M484 60 L652 59 L652 180 L484 180 Z" fill="${glass}"/>
  <path d="M664 59 L752 58 Q760 58 761 66 L763 180 L664 180 Z" fill="${glass}"/>
  <!-- reflections -->
  <path d="M200 70 L232 70 L176 172 L150 172 Z" fill="#fff" opacity="0.08"/>
  <path d="M520 66 L548 66 L506 176 L480 176 Z" fill="#fff" opacity="0.06"/>
  <!-- door cut lines -->
  <path d="M304 58 L306 352 M478 57 L480 352" stroke="rgba(0,0,0,.35)" stroke-width="1.5" fill="none"/>
  <path d="M480 194 L700 194" stroke="rgba(0,0,0,.25)" stroke-width="3" fill="none"/>
  <path d="M176 66 L172 180 Q170 260 182 352" stroke="rgba(0,0,0,.22)" stroke-width="1.5" fill="none"/>
  <!-- handles -->
  <rect x="270" y="200" width="24" height="7" rx="3" fill="${trim}"/>
  <rect x="444" y="200" width="24" height="7" rx="3" fill="${trim}"/>
  <!-- mirror -->
  <path d="M150 162 L170 156 L176 176 L156 182 Z" fill="${trim}"/>
  <!-- lower cladding, arches, bumpers -->
  <path d="M86 360 A66 66 0 0 1 214 360 L210 360 A62 62 0 0 0 90 360 Z" fill="${trim}"/>
  <path d="M584 360 A66 66 0 0 1 712 360 L708 360 A62 62 0 0 0 588 360 Z" fill="${trim}"/>
  <rect x="214" y="346" width="370" height="14" fill="${trim}"/>
  <path d="M26 312 L86 312 L86 360 L40 360 Q30 360 30 352 Z" fill="${trim}"/>
  <path d="M712 312 L780 312 L782 352 Q782 360 772 360 L712 360 Z" fill="${trim}"/>
  <!-- lamps -->
  <rect x="27" y="200" width="34" height="30" rx="11" fill="#F6F6F2" stroke="#1B1B1B" stroke-width="5"/><rect x="36" y="208" width="16" height="14" rx="5" fill="#DADAD4"/>
  <rect x="764" y="120" width="16" height="132" rx="6" fill="#C4271B"/>
  <rect x="767" y="126" width="6" height="120" rx="3" fill="#F04A3A" opacity="0.7"/>
  ${wheel(fw, wy)}${wheel(rw, wy)}
  <!-- charge port -->
  <rect x="98" y="270" width="18" height="14" rx="2" fill="none" stroke="rgba(0,0,0,.35)"/>
  <text x="400" y="414" text-anchor="middle" font-size="11" fill="#6B6964">${battery === 'lr' ? 'Long Range' : 'Standard Range'} · schematic, not to engineering scale</text>
</svg>`;
}

/** Top-view seating plan for the three packaging modes. */
export const LAYOUTS = {
  four: { label: '4 seats', cargo: 'Target ≈ 25 cu ft behind row 2', seats: ['fl', 'fr', 'rl', 'rr'], cargoX: 610 },
  twoCargo: { label: '2 seats + cargo', cargo: 'Target ≈ 45 cu ft with row 2 folded', seats: ['fl', 'fr'], folded: ['rl', 'rr'], cargoX: 420 },
  flat: { label: 'Flat load', cargo: 'Target ≈ 60 cu ft, front passenger folded', seats: ['fl'], folded: ['fr', 'rl', 'rr'], cargoX: 420, long: true },
};

export function seatPlan(mode = 'four', fabricHex = '#B9B7B1') {
  const L = LAYOUTS[mode] || LAYOUTS.four;
  const pos = { fl: [220, 70], fr: [220, 190], rl: [410, 70], rr: [410, 190] };
  const seat = (k) => {
    const [x, y] = pos[k];
    return `<g><rect x="${x}" y="${y}" width="96" height="84" rx="14" fill="${fabricHex}" stroke="#1B1B1B" stroke-width="2"/><rect x="${x + 70}" y="${y + 6}" width="22" height="72" rx="8" fill="${fabricHex}" stroke="#1B1B1B" stroke-width="2"/></g>`;
  };
  const folded = (k) => {
    const [x, y] = pos[k];
    return `<rect x="${x}" y="${y}" width="96" height="84" rx="6" fill="url(#hatch)" stroke="#6B6964" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  };
  const cargoW = 700 - (L.long ? 220 : L.cargoX);
  const cargoX = L.long ? 320 : L.cargoX;
  const cargoY = L.long ? 186 : 64;
  const cargoH = L.long ? 96 : 216;
  return `<svg viewBox="0 0 800 340" role="img" aria-labelledby="pt pd" xmlns="http://www.w3.org/2000/svg">
  <title id="pt">Seating plan: ${esc(L.label)}</title><desc id="pd">${esc(L.cargo)}. Targets are not measured values.</desc>
  <defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#EAE4D7"/><line x1="0" y1="0" x2="0" y2="8" stroke="#B5AE9E" stroke-width="3"/></pattern></defs>
  <rect x="60" y="30" width="690" height="280" rx="70" fill="#FBFAF6" stroke="#141414" stroke-width="3"/>
  <path d="M150 44 Q120 170 150 296" stroke="#2A3138" stroke-width="10" fill="none" opacity="0.8"/>
  <rect x="${cargoX}" y="${cargoY}" width="${cargoW}" height="${cargoH}" fill="none" stroke="#DD5A2B" stroke-width="3" stroke-dasharray="8 5"/>
  <text x="${cargoX + cargoW / 2}" y="${cargoY + cargoH / 2 + 4}" text-anchor="middle" font-size="14" font-weight="700" fill="#B5401B">Cargo</text>
  ${(L.folded || []).map(folded).join('')}${L.seats.map(seat).join('')}
  <circle cx="190" cy="112" r="20" fill="none" stroke="#141414" stroke-width="5"/>
  <text x="400" y="332" text-anchor="middle" font-size="12" fill="#6B6964">${esc(L.cargo)} · targets, to be measured to SAE J1100</text>
</svg>`;
}
