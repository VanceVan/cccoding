# -*- coding: utf-8 -*-
"""Reading copy of the PDR talk: large type, running clock, one block per slide."""
import os
from docx import Document
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_TAB_ALIGNMENT, WD_BREAK
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from talk import S, TOTAL, CUT_TOTAL, clock

D = os.path.dirname(os.path.abspath(__file__))
NAVY = RGBColor(0x1F, 0x3B, 0x73)
INK = RGBColor(0x1A, 0x1A, 0x1A)
FONT = "Calibri"

doc = Document()
for sec in doc.sections:
    sec.top_margin = sec.bottom_margin = Inches(0.7)
    sec.left_margin = sec.right_margin = Inches(0.85)
st = doc.styles["Normal"]
st.font.name = FONT
st.font.size = Pt(13.5)
st.element.rPr.rFonts.set(qn("w:ascii"), FONT)
st.element.rPr.rFonts.set(qn("w:hAnsi"), FONT)
st.paragraph_format.line_spacing = 1.45
st.paragraph_format.space_after = Pt(11)

TEXT_W = 6.8


def para(text, size=13.5, bold=False, after=11, align=None, indent=0.0, keep=False):
    p = doc.add_paragraph()
    r = p.add_run(text)
    r.font.size = Pt(size); r.font.bold = bold; r.font.name = FONT; r.font.color.rgb = INK
    p.paragraph_format.space_after = Pt(after)
    p.paragraph_format.left_indent = Inches(indent)
    p.paragraph_format.keep_with_next = keep
    if align is not None:
        p.alignment = align
    return p


def rule(color=NAVY, thick=12):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0); p.paragraph_format.space_after = Pt(7)
    p.paragraph_format.keep_with_next = True
    pb = OxmlElement("w:pBdr"); b = OxmlElement("w:bottom")
    b.set(qn("w:val"), "single"); b.set(qn("w:sz"), str(thick))
    b.set(qn("w:space"), "1"); b.set(qn("w:color"), "1F3B73")
    pb.append(b); p._p.get_or_add_pPr().append(pb)
    return p


# ------------------------------------------------------------------ cover
para("PDR Reading Script", size=26, bold=True, after=2)
para("Reaction-Managed Yard Tool Interface   |   Vance Van Volkenburgh",
     size=13, after=16)

para(f"Full read: {clock(TOTAL)}        "
     f"With the [CUT] paragraphs dropped: {clock(CUT_TOTAL)}", size=14, bold=True, after=6)
para("Paced at 125 words per minute. If you are reading faster than the clock in the "
     "margin, slow down rather than cut.", size=12, after=16)

# ------------------------------------------------------------- timing card
t = doc.add_table(rows=1, cols=4)
t.alignment = WD_TABLE_ALIGNMENT.LEFT
widths = [0.55, 4.25, 0.95, 1.05]
g = t._tbl.find(qn("w:tblGrid"))
if g is not None:
    t._tbl.remove(g)
g = OxmlElement("w:tblGrid")
for w in widths:
    gc = OxmlElement("w:gridCol"); gc.set(qn("w:w"), str(int(w * 1440))); g.append(gc)
t._tbl.tblPr.addnext(g)
bd = OxmlElement("w:tblBorders")
for side in ("top", "left", "bottom", "right", "insideH", "insideV"):
    e = OxmlElement("w:" + side)
    e.set(qn("w:val"), "single"); e.set(qn("w:sz"), "4")
    e.set(qn("w:space"), "0"); e.set(qn("w:color"), "C8C8C8")
    bd.append(e)
t._tbl.tblPr.append(bd)

for i, h in enumerate(["#", "Slide", "Length", "Ends at"]):
    c = t.rows[0].cells[i]; c.text = ""
    r = c.paragraphs[0].add_run(h)
    r.font.bold = True; r.font.size = Pt(10.5); r.font.name = FONT
    c.paragraphs[0].paragraph_format.space_after = Pt(1)
    sh = OxmlElement("w:shd"); sh.set(qn("w:val"), "clear"); sh.set(qn("w:fill"), "EDEFF2")
    c._tc.get_or_add_tcPr().append(sh)

run_t = 0
ENDS = {}
for n, title, sec, paras in S:
    run_t += sec
    ENDS[n] = run_t
    cs = t.add_row().cells
    for i, v in enumerate([str(n), title, clock(sec), clock(run_t)]):
        cs[i].text = ""
        pp = cs[i].paragraphs[0]; pp.paragraph_format.space_after = Pt(1)
        r = pp.add_run(v)
        r.font.size = Pt(10.5); r.font.name = FONT
        r.font.bold = (i == 3 and n in (9, 14, 17))
for r_ in t.rows:
    for i, w in enumerate(widths):
        r_.cells[i].width = Inches(w)

para("", size=9, after=4)
para("Checkpoints: you should be leaving slide 9 at about "
     f"{clock(ENDS[9])} and slide 14 at about {clock(ENDS[14])}. "
     "If you are more than a minute past either, take the [CUT] paragraphs from "
     "there on.", size=11.5, after=0)

doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

# ------------------------------------------------------------ the script
for idx, (n, title, sec, paras) in enumerate(S):
    hp = doc.add_paragraph()
    hp.paragraph_format.space_before = Pt(0 if idx == 0 else 20)
    hp.paragraph_format.space_after = Pt(1)
    hp.paragraph_format.keep_with_next = True
    tab = hp.paragraph_format.tab_stops
    tab.add_tab_stop(Inches(TEXT_W), WD_TAB_ALIGNMENT.RIGHT)
    r = hp.add_run(f"SLIDE {n}")
    r.font.size = Pt(17); r.font.bold = True; r.font.color.rgb = NAVY; r.font.name = FONT
    r2 = hp.add_run(f"   {title}")
    r2.font.size = Pt(14); r2.font.bold = True; r2.font.color.rgb = INK; r2.font.name = FONT
    r3 = hp.add_run(f"\t{clock(sec)}   ends {clock(ENDS[n])}")
    r3.font.size = Pt(11.5); r3.font.bold = True; r3.font.color.rgb = NAVY; r3.font.name = FONT
    rule()

    for j, (text, cuttable) in enumerate(paras):
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(12)
        p.paragraph_format.line_spacing = 1.45
        p.paragraph_format.keep_with_next = (j < len(paras) - 1)
        kl = OxmlElement("w:keepLines"); kl.set(qn("w:val"), "true")
        p._p.get_or_add_pPr().append(kl)
        if cuttable:
            cr = p.add_run("[CUT]  ")
            cr.font.size = Pt(13.5); cr.font.bold = True; cr.font.name = FONT
            cr.font.color.rgb = NAVY
        tr = p.add_run(text)
        tr.font.size = Pt(13.5); tr.font.name = FONT; tr.font.color.rgb = INK

doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)
para("Before you start", size=17, bold=True, after=8)
for b in ["Slides 14 and 15 are the argument. If you are running long, take the time "
          "out of slides 4, 6 and 16, never out of those two.",
          "The [CUT] paragraphs are chosen so that dropping all of them still leaves "
          "every required PDR section covered.",
          "Three minutes of Q&A follow. The two questions to expect: why not a powered "
          "chair, and why the outrigger does not just become a trip hazard.",
          "If you lose your place, the slide number in the margin matches the deck.",
          "Slide 18 is a references backup. It is not presented and has no script; "
          "leave it up during Q and A."]:
    p = para("•  " + b, size=12.5, after=8, indent=0.25)
    p.paragraph_format.first_line_indent = Inches(-0.18)

# ------------------------------------------------------------ page footer
def _field(par, instr):
    for tag, attr in (("begin", None), (None, instr), ("end", None)):
        if tag:
            fc = OxmlElement("w:fldChar"); fc.set(qn("w:fldCharType"), tag)
            r = OxmlElement("w:r"); r.append(fc); par._p.append(r)
        else:
            it = OxmlElement("w:instrText"); it.set(qn("xml:space"), "preserve")
            it.text = attr
            r = OxmlElement("w:r"); r.append(it); par._p.append(r)


for sec in doc.sections:
    fp = sec.footer.paragraphs[0]
    fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = fp.add_run("PDR reading script    \u00b7    page ")
    run.font.size = Pt(9.5); run.font.name = FONT; run.font.color.rgb = INK
    _field(fp, "PAGE")
    for r in fp.runs:
        r.font.size = Pt(9.5); r.font.name = FONT

doc.save(f"{D}/Vvanvolkenburgh_PDR_Reading_Script.docx")
print(f"reading script saved: {clock(TOTAL)} full, {clock(CUT_TOTAL)} cut")
