// M12A1 Figure 1 — PD-RPM context diagram.
// Black-box view: one system of interest, twelve external entities, every
// flow that crosses the boundary. Element and interface IDs match M7A1.
const fs = require('fs');

const W = 1400, H = 780;
// system of interest
const SX = 455, SY = 300, SW = 490, SH = 210;
// side entities
const LX = 25, RX = 1175, EW = 205, EH = 62;
const ROW = [330, 405, 480];                    // arrow y, box centred on it
// top and bottom entities
const TW = 170, TH = 56, TY = 50, BY = 650;
const COL = [505, 700, 895];                    // arrow x, box centred on it

const PAL = {
  home:  { fill: '#E7EEF7', stroke: '#4A7AB0' },
  clin:  { fill: '#E8F1EA', stroke: '#5E8F6E' },
  gov:   { fill: '#FBF0DC', stroke: '#B08A2E' },
  supp:  { fill: '#F2EFF6', stroke: '#7E6FA0' },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// a box with up to two centred lines
const box = (x, y, w, h, lines, pal, bold = 0) => {
  const n = lines.length;
  const start = y + h / 2 - ((n - 1) * 17) / 2 + 5;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5"
      fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="1.8"/>` +
    lines.map((t, i) => `<text x="${x + w / 2}" y="${start + i * 17}" class="ent${i < bold ? ' b' : ''}">${esc(t)}</text>`).join('');
};

// label block, left-aligned at (x,y), lines stacked downward
const lab = (x, y, lines, anchor = 'middle') =>
  lines.map((t, i) => `<text x="${x}" y="${y + i * 15}" class="flow" text-anchor="${anchor}">${esc(t)}</text>`).join('');

const out = [];

// ---------------------------------------------------------------- arrows --
// horizontal: from the side entity to the system, or the reverse, or both
const hArrow = (side, y, dir) => {
  const x1 = side === 'L' ? LX + EW : SX + SW;
  const x2 = side === 'L' ? SX : RX;
  const a = `<line x1="${x1 + 6}" y1="${y}" x2="${x2 - 6}" y2="${y}"
      stroke="#333" stroke-width="1.7"
      marker-end="url(#ar)"${dir === 'both' ? ' marker-start="url(#arS)"' : ''}/>`;
  // one-way arrows pointing INTO the system from the right side need reversing
  if (side === 'R' && dir === 'in') {
    return `<line x1="${x2 - 6}" y1="${y}" x2="${x1 + 6}" y2="${y}"
      stroke="#333" stroke-width="1.7" marker-end="url(#ar)"/>`;
  }
  return a;
};
const vArrow = (x, from, to, dashed) =>
  `<line x1="${x}" y1="${from}" x2="${x}" y2="${to}" stroke="#333" stroke-width="1.7"
     ${dashed ? 'stroke-dasharray="7 5"' : ''} marker-end="url(#ar)"/>`;

// --------------------------------------------------------------- content --
const LEFT = [
  { lines: ['Patient and Caregiver'], flow: ['Symptom and weight entries;', 'reminders and status'], dir: 'both' },
  { lines: ['PD Cycler (CY-1)'], flow: ['Treatment record', 'per session  (IR-1)'], dir: 'in' },
  { lines: ['Household Mains Supply'], flow: ['120 VAC, 60 Hz', 'and ride-through  (IR-5)'], dir: 'in' },
];
const RIGHT = [
  { lines: ['Home Dialysis Care Team'], flow: ['Alerts and trends out,', 'acknowledgement back'], dir: 'both' },
  { lines: ['Clinician Workstation', '(CS-1)'], flow: ['Rendered triage', 'queue  (IR-4)'], dir: 'out' },
  { lines: ['Electronic Health', 'Record (EH-1)'], flow: ['HL7 v2.5.1 and FHIR R4', 'exchange  (IR-3)'], dir: 'both' },
];
const TOP = [
  { lines: ['Regulators', '(FDA, OCR)'], flow: ['Device clearance,', 'HIPAA obligations'] },
  { lines: ['Health System IT', 'and Security'], flow: ['Security review,', 'identity and access'] },
  { lines: ['Payer and CMS'], flow: ['Billing and quality', 'reporting rules'] },
];
const BOT = [
  { lines: ['LTE-M Carrier', 'Network (CN-1)'], flow: ['Store-and-forward', 'transport  (IR-2)'] },
  { lines: ['Cycler Manufacturer'], flow: ['Firmware revisions,', 'interface changes'] },
  { lines: ['Supplies Vendor'], flow: ['Consumable order', 'and delivery status'] },
];

// draw order: arrows first, boxes over them
LEFT.forEach((e, i) => out.push(hArrow('L', ROW[i], e.dir)));
RIGHT.forEach((e, i) => out.push(hArrow('R', ROW[i], e.dir === 'out' ? 'out' : e.dir)));
TOP.forEach((_, i) => out.push(vArrow(COL[i], TY + TH + 6, SY - 6, true)));
BOT.forEach((_, i) => out.push(vArrow(COL[i], BY - 6, SY + SH + 6, false)));

// system of interest
out.push(`<rect x="${SX}" y="${SY}" width="${SW}" height="${SH}" rx="8"
   fill="#1F3864" stroke="#13233F" stroke-width="2"/>`);
out.push(`<text x="${SX + SW / 2}" y="${SY + 78}" class="sys">PD-RPM</text>`);
out.push(`<text x="${SX + SW / 2}" y="${SY + 112}" class="sys2">Peritoneal Dialysis Remote</text>`);
out.push(`<text x="${SX + SW / 2}" y="${SY + 135}" class="sys2">Patient Monitoring System</text>`);
out.push(`<text x="${SX + SW / 2}" y="${SY + 168}" class="sys3">system of interest</text>`);

// entity boxes and flow labels
LEFT.forEach((e, i) => {
  out.push(box(LX, ROW[i] - EH / 2, EW, EH, e.lines, PAL.home));
  out.push(lab((LX + EW + SX) / 2, ROW[i] - 22, e.flow));
});
RIGHT.forEach((e, i) => {
  out.push(box(RX, ROW[i] - EH / 2, EW, EH, e.lines, PAL.clin));
  out.push(lab((SX + SW + RX) / 2, ROW[i] - 22, e.flow));
});
TOP.forEach((e, i) => {
  out.push(box(COL[i] - TW / 2, TY, TW, TH, e.lines, PAL.gov));
  out.push(lab(COL[i] + 12, TY + TH + 46, e.flow, 'start'));
});
BOT.forEach((e, i) => {
  out.push(box(COL[i] - TW / 2, BY, TW, TH, e.lines, PAL.supp));
  out.push(lab(COL[i] + 12, SY + SH + 48, e.flow, 'start'));
});

// legend
out.push(`<line x1="40" y1="748" x2="78" y2="748" stroke="#333" stroke-width="1.7" marker-end="url(#ar)"/>`);
out.push(`<text x="86" y="753" class="leg">data, physical or energy flow across the boundary</text>`);
out.push(`<line x1="540" y1="748" x2="578" y2="748" stroke="#333" stroke-width="1.7" stroke-dasharray="7 5" marker-end="url(#ar)"/>`);
out.push(`<text x="586" y="753" class="leg">control or constraint imposed on the system</text>`);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
  <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M 0 0 L 10 5 L 0 10 z" fill="#333"/></marker>
  <marker id="arS" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M 0 0 L 10 5 L 0 10 z" fill="#333"/></marker>
</defs>
<style>
  text { font-family: Arial, Helvetica, sans-serif; }
  .ent  { font-size: 15px; fill: #14213A; text-anchor: middle; font-weight: 600; }
  .flow { font-size: 12.5px; fill: #333; }
  .sys  { font-size: 40px; fill: #fff; text-anchor: middle; font-weight: 700; letter-spacing: 1px; }
  .sys2 { font-size: 18px; fill: #D8E2F0; text-anchor: middle; }
  .sys3 { font-size: 14px; fill: #A9BBD6; text-anchor: middle; font-style: italic; }
  .leg  { font-size: 13px; fill: #444; }
</style>
<rect width="${W}" height="${H}" fill="#fff"/>
${out.join('\n')}
</svg>`;

fs.writeFileSync(__dirname + '/m12a1_fig.html',
  `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#fff}</style>${svg}`);
fs.writeFileSync(__dirname + '/m12a1_fig.svg', svg);
console.log('figure written —', LEFT.length + RIGHT.length + TOP.length + BOT.length, 'external entities');
