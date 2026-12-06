// Builds the Integration Defect Register .docx using the Part A renderer,
// with a simple banner instead of the report title page.
const fs = require('fs'); const path = require('path');
process.env.HFRMS_SIMPLE_HEADER = '1';
const src = fs.readFileSync(path.join(__dirname, 'build_partA.js'), 'utf8');
const patched = src
  .replace("require(path.join(__dirname, 'partA_content.js'))",
           "require(path.join(__dirname, 'five_questions_content.js'))")
  .replace("'HFRMS_Final_Report_PartA_Sprints1-2_v1.docx'",
           "'HFRMS_Five_Questions_Dec6.docx'")
  // banner instead of a full title page
  .replace(/body\.push\(new Paragraph\(\{ spacing: \{ before: 2400 \}, children: \[\] \}\)\);/,
           "body.push(new Paragraph({ spacing: { before: 0 }, children: [] }));")
  .replace(/tp\(C\.SUBTITLE, \{ size: 24, color: '44474F' \}, 160\);/,
           "tp(C.SUBTITLE, { size: 20, color: '44474F' }, 120);")
  .replace(/tp\(C\.TITLE, \{ size: 44, bold: true, color: '1F3864' \}\);/,
           "tp(C.TITLE, { size: 34, bold: true, color: '1F3864' });")
  // drop the title-page divider rule; the banner has its own
  .replace(/body\.push\(new Paragraph\(\{ spacing: \{ before: 420, after: 420 \},[\s\S]*?children: \[\] \}\)\);\n/, '')
  .replace(/tp\(C\.TEAM[\s\S]*?body\.push\(new Paragraph\(\{ children: \[new PageBreak\(\)\] \}\)\);\n/,
           "tp(C.COURSE, { size: 19, color: '44474F' }, 60);\nbody.push(new Paragraph({ spacing: { before: 240, after: 260 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: '1F3864', space: 1 } }, children: [] }));\n");
// these notes are "Default:" asides, not scaffolding to delete
const patched2 = patched
  .replace("shading: { type: ShadingType.CLEAR, fill: 'FDECEC' },\n      border: { left: { style: BorderStyle.SINGLE, size: 12, color: 'C0392B', space: 6 } },\n      children: [new TextRun({ text: 'BUILD NOTE \u2014 DELETE BEFORE SUBMISSION.  ',\n        size: 19, bold: true, font: FONT, color: 'C0392B' }),\n        ...runs(v, { size: 19, italics: true, font: FONT, color: '7A3B33' }) }));",
           "PLACEHOLDER_NOT_USED")
  .replace(/color: 'C0392B'/g, "color: '5B6676'")
  .replace(/fill: 'FDECEC'/g, "fill: 'F0F2F6'")
  .replace(/color: '7A3B33'/g, "color: '44474F'")
  .replace(/text: 'BUILD NOTE \u2014 DELETE BEFORE SUBMISSION\.  '/g, "text: 'Default.  '");
const tmp = path.join(__dirname, '.build_five.gen.js');
fs.writeFileSync(tmp, patched2);
require(tmp);
setTimeout(() => { try { fs.unlinkSync(tmp); } catch (e) {} }, 3000);
