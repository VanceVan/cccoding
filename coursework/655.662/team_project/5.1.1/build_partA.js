// Renders partA_content.js to a .docx formatted as the integrated team report.
// Usage: node build_partA.js
const fs = require('fs');
const path = require('path');
const M = '/opt/node-tools/node_modules/docx';
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType,
  ShadingType, BorderStyle, HeadingLevel, AlignmentType, ImageRun, Footer,
  PageNumber, TableOfContents, PageBreak, TableLayoutType, convertInchesToTwip,
} = require(M);

// usable text width on Letter with the margins set below, in twips
const TEXTW = 12240 - 1180 - 1180;

const C = require(path.join(__dirname, 'partA_content.js'));
const FIG = path.join(__dirname, 'figures');
const FONT = 'Calibri';
const EMU = 96; // px per inch for ImageRun sizing

// ---------------------------------------------------------------- inline --
const runs = (s, opt = {}) => {
  const out = []; const re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g; let last = 0, m;
  while ((m = re.exec(s)) !== null) {
    if (m.index > last) out.push(new TextRun({ text: s.slice(last, m.index), ...opt }));
    const t = m[0];
    // opt last would clobber these (a cell passes bold:false), so spread first
    if (t.startsWith('**')) out.push(new TextRun({ ...opt, text: t.slice(2, -2), bold: true }));
    else out.push(new TextRun({ ...opt, text: t.slice(1, -1), italics: true }));
    last = m.index + t.length;
  }
  if (last < s.length) out.push(new TextRun({ text: s.slice(last), ...opt }));
  return out;
};
// split on \n so table cells can hold multiple lines
const cellParas = (s, opt = {}, align) => String(s).split('\n').map((line) =>
  new Paragraph({ children: runs(line, opt), alignment: align,
    spacing: { before: 20, after: 20 } }));

// ----------------------------------------------------------------- table --
const BORDER = { style: BorderStyle.SINGLE, size: 3, color: '9099A8' };
const BORDERS = { top: BORDER, bottom: BORDER, left: BORDER, right: BORDER,
  insideHorizontal: BORDER, insideVertical: BORDER };

const mkTable = (t) => {
  const sz = 18; // 9pt
  const showHead = t.head && t.head.some((h) => h);
  const rows = [];
  if (showHead) {
    rows.push(new TableRow({ tableHeader: true,
      children: t.head.map((h, i) => new TableCell({
        shading: { type: ShadingType.CLEAR, fill: 'DCE3EC' },
        width: t.widths ? { size: Math.round(TEXTW * t.widths[i] / 100), type: WidthType.DXA } : undefined,
        margins: { top: 60, bottom: 60, left: 90, right: 90 },
        children: cellParas(h, { bold: true, size: sz, font: FONT },
          t.center && i > 0 ? AlignmentType.CENTER : undefined),
      })) }));
  }
  t.rows.forEach((r) => {
    rows.push(new TableRow({ children: r.map((c, i) => new TableCell({
      width: t.widths ? { size: Math.round(TEXTW * t.widths[i] / 100), type: WidthType.DXA } : undefined,
      margins: { top: 60, bottom: 60, left: 90, right: 90 },
      children: cellParas(c, { size: sz, font: FONT,
        bold: !!(t.boldFirst && i === 0) },
        t.center && i > 0 ? AlignmentType.CENTER : undefined),
    })) }));
  });
  const cols = t.widths
    ? t.widths.map((w) => Math.round(TEXTW * w / 100))
    : undefined;
  return new Table({ width: { size: 100, type: WidthType.PERCENTAGE },
    layout: cols ? TableLayoutType.FIXED : undefined,
    columnWidths: cols, borders: BORDERS, rows });
};

const caption = (text, before) => new Paragraph({
  spacing: { before: before ? 160 : 60, after: before ? 60 : 200 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text, size: 17, italics: true, font: FONT, color: '44474F' })],
});

// ---------------------------------------------------------------- figure --
const mkFigure = (f) => {
  const buf = fs.readFileSync(path.join(FIG, f.file));
  const d = buf.subarray(16, 24);
  const pw = d.readUInt32BE(0), ph = d.readUInt32BE(4);
  const w = f.w, h = w * (ph / pw);
  return new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 160, after: 40 },
    children: [new ImageRun({ data: buf,
      transformation: { width: Math.round(w * EMU), height: Math.round(h * EMU) } })],
  });
};

// ----------------------------------------------------------------- build --
const body = [];

// ---- title page
const tp = (text, opt, space) => body.push(new Paragraph({
  alignment: AlignmentType.CENTER, spacing: { before: space || 0, after: 0 },
  children: [new TextRun({ font: FONT, ...opt, text })] }));
body.push(new Paragraph({ spacing: { before: 2400 }, children: [] }));
tp(C.TITLE, { size: 44, bold: true, color: '1F3864' });
tp(C.SUBTITLE, { size: 24, color: '44474F' }, 160);
body.push(new Paragraph({ spacing: { before: 420, after: 420 },
  alignment: AlignmentType.CENTER,
  border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: '1F3864', space: 1 } },
  children: [] }));
tp(C.TEAM, { size: 26, bold: true });
tp(C.MEMBERS, { size: 20 }, 120);
tp(C.COURSE, { size: 20 }, 360);
tp('Johns Hopkins University, Whiting School of Engineering', { size: 20 }, 40);
tp('December 2026', { size: 20 }, 40);
body.push(new Paragraph({ children: [new PageBreak()] }));

// ---- content
C.blocks.forEach((b) => {
  const [kind, v] = b;

  if (kind === 'toc') {
    body.push(new Paragraph({ spacing: { after: 200 },
      children: [new TextRun({ text: 'Contents', size: 32, bold: true, font: FONT, color: '1F3864' })] }));
    body.push(new TableOfContents('Contents', { hyperlinks: true, headingStyleRange: '1-2' }));
    body.push(new Paragraph({ spacing: { before: 160 },
      indent: { left: convertInchesToTwip(0.18) },
      shading: { type: ShadingType.CLEAR, fill: 'FDECEC' },
      border: { left: { style: BorderStyle.SINGLE, size: 12, color: 'C0392B', space: 6 } },
      children: [new TextRun({ text: 'BUILD NOTE — DELETE BEFORE SUBMISSION.  ',
        size: 19, bold: true, font: FONT, color: 'C0392B' }),
        new TextRun({ text: 'To populate the contents, right-click the table above and choose Update Field.',
          size: 19, italics: true, font: FONT, color: '7A3B33' })] }));
    return;
  }
  if (kind === 'pb') { body.push(new Paragraph({ children: [new PageBreak()] })); return; }

  if (kind === 'part') {
    body.push(new Paragraph({ spacing: { before: 120, after: 260 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 10, color: '1F3864', space: 4 } },
      children: [new TextRun({ text: v, size: 30, bold: true, font: FONT, color: '1F3864' })] }));
    return;
  }
  if (kind === 'h1') {
    body.push(new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 300, after: 140 },
      children: [new TextRun({ text: v, size: 26, bold: true, font: FONT, color: '1F3864' })] }));
    return;
  }
  if (kind === 'h2') {
    body.push(new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 240, after: 100 },
      children: [new TextRun({ text: v, size: 23, bold: true, font: FONT, color: '2E4F7F' })] }));
    return;
  }
  if (kind === 'h3') {
    body.push(new Paragraph({ heading: HeadingLevel.HEADING_3, spacing: { before: 180, after: 80 },
      children: [new TextRun({ text: v, size: 21, bold: true, font: FONT, color: '44474F' })] }));
    return;
  }
  if (kind === 'p') {
    body.push(new Paragraph({ spacing: { before: 60, after: 140, line: 300 },
      alignment: AlignmentType.JUSTIFIED,
      children: runs(v, { size: 21, font: FONT }) }));
    return;
  }
  if (kind === 'bul' || kind === 'num') {
    v.forEach((item, i) => body.push(new Paragraph({
      spacing: { before: 40, after: 60, line: 280 },
      indent: { left: convertInchesToTwip(0.35), hanging: convertInchesToTwip(0.2) },
      children: [new TextRun({ text: kind === 'bul' ? '•  ' : `${i + 1}.  `, size: 21, font: FONT }),
        ...runs(item, { size: 21, font: FONT })] })));
    return;
  }
  if (kind === 'refs') {
    v.forEach((r) => body.push(new Paragraph({
      spacing: { before: 60, after: 100, line: 280 },
      indent: { left: convertInchesToTwip(0.5), hanging: convertInchesToTwip(0.5) },
      children: runs(r, { size: 21, font: FONT }) })));
    return;
  }
  if (kind === 'owner') {
    body.push(new Paragraph({
      spacing: { before: 100, after: 180, line: 280 },
      indent: { left: convertInchesToTwip(0.18) },
      shading: { type: ShadingType.CLEAR, fill: 'FDECEC' },
      border: { left: { style: BorderStyle.SINGLE, size: 12, color: 'C0392B', space: 6 } },
      children: [new TextRun({ text: 'BUILD NOTE — DELETE BEFORE SUBMISSION.  ',
        size: 19, bold: true, font: FONT, color: 'C0392B' }),
        ...runs(v, { size: 19, italics: true, font: FONT, color: '7A3B33' })] }));
    return;
  }
  if (kind === 'tbl') {
    body.push(caption(v.cap, true));
    body.push(mkTable(v));
    body.push(new Paragraph({ spacing: { after: 160 }, children: [] }));
    return;
  }
  if (kind === 'fig') {
    body.push(mkFigure(v));
    body.push(caption(v.cap));
    return;
  }
  throw new Error('unknown block ' + kind);
});

const doc = new Document({
  styles: { default: { document: { run: { font: FONT, size: 21 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 },
      margin: { top: 1080, bottom: 1080, left: 1180, right: 1180 } } },
    footers: { default: new Footer({ children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ children: ['Page ', PageNumber.CURRENT], size: 17,
        font: FONT, color: '70757F' })] })] }) },
    children: body,
  }],
});

const out = path.join(__dirname, 'HFRMS_Final_Report_PartA_Sprints1-2_v1.docx');
Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(out, buf);
  console.log('wrote', out, (buf.length / 1024).toFixed(0) + ' KB');
});
