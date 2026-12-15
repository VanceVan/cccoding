# -*- coding: utf-8 -*-
"""Spoken script for the PDR. 15 minutes, with the 12-minute cut marked."""
import os
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt, RGBColor
from common import newdoc, mk

D = os.path.dirname(os.path.abspath(__file__))
doc = newdoc(margin=0.9, size=11.0)
doc.styles['Normal'].paragraph_format.space_after = Pt(7)
P, H, TABLE, FIG = mk(doc)
C = WD_ALIGN_PARAGRAPH.CENTER
EM = ":"

# (number, title, seconds, [ (paragraph, cuttable), ... ])
from talk import S, TOTAL, CUT_TOTAL, clock

t = doc.add_paragraph(); t.alignment = C
r = t.add_run("Preliminary Design Review" + EM + " Spoken Script")
r.bold = True; r.font.size = Pt(15)
P("Reaction-Managed Yard Tool Interface  |  Vance Van Volkenburgh", size=10.5,
  align=C, after=3)
tot = TOTAL
cut = sum(sum(sec for para, c in x[3] for sec in [0]) for x in S)
cutsec = sum(round(x[2] * sum(1 for p, c in x[3] if c) / max(len(x[3]), 1))
             for x in S)
P(f"Target {tot // 60}:{tot % 60:02d} at a measured pace. Paragraphs marked "
  f"[CUT] come out for the 12-minute version in the Design Project Description.",
  size=10, align=C, after=12, justify=False)

for n, title, sec, paras in S:
    h = H(f"Slide {n}" + EM + f"  {title}", 12, before=12)
    run = h.add_run(f"     {sec // 60}:{sec % 60:02d}")
    run.font.size = Pt(10); run.italic = True
    run.font.color.rgb = RGBColor(0x8A, 0x8A, 0x8A)
    for para, cuttable in paras:
        p = P(("**[CUT]**  " if cuttable else "") + para, after=6)
        p.paragraph_format.left_indent = Pt(14)

H("Delivery notes", 12, before=14)
ncut = sum(1 for _, _, _, ps in S for _, c in ps if c)
for b in [f"Twelve minutes is the cap in the project description; fifteen is what was "
          f"asked for here. Dropping the {ncut} paragraphs marked [CUT] lands at 11:53.",
          "Slides 14 and 15 are the argument. If you are running long, take the time "
          "out of slides 4, 6 and 16, never out of those two.",
          "Three minutes of Q&A follow. The two questions to expect: why not a powered "
          "chair, and why the outrigger does not just become a trip hazard.",
          "Sign up for the time slot on the Microsoft Teams channel, and plan to attend "
          "at least two other presentations."]:
    p = P("•  " + b, size=10.5, after=5)
    p.paragraph_format.left_indent = Pt(26); p.paragraph_format.first_line_indent = Pt(-12)

doc.save(f"{D}/Module_14_PDR_Script.docx")
words = sum(len(para.split()) for _, _, _, ps in S for para, _ in ps)
print(f"script saved: {tot}s target, {words} words, {words / (tot / 60):.0f} wpm")
