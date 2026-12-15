# -*- coding: utf-8 -*-
"""PDR deck rebuilt in the DT12 Nutshells house style.

Content follows the version the user edited (kickers removed, their
punctuation and name spelling). Formatting follows the supplied template:
10 x 5.625 in, green title bar #6AA84F, teal title background #A2C4C9,
Proxima Nova, JHU BME logo top right, slide numbers.
"""
import os
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

D = os.path.dirname(os.path.abspath(__file__))
GREEN = RGBColor(0x6A, 0xA8, 0x4F)
TEAL = RGBColor(0xA2, 0xC4, 0xC9)
INK = RGBColor(0x1A, 0x1A, 0x1A)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
FONT = "Proxima Nova"
LOGO = f"{D}/jhu_bme_logo.png"
F = lambda n: f"{D}/{n}"

prs = Presentation(f"{D}/template_nutshells.pptx")
ids = prs.slides._sldIdLst
for s in list(ids):
    prs.part.drop_rel(s.rId)
    ids.remove(s)

BLANK = prs.slide_layouts[10]       # BLANK, keeps the slide-number placeholder
TITLE_L = prs.slide_layouts[0]
BODY_T, BODY_B = 1.00, 5.15         # usable vertical band under the green bar


def bar_slide(title):
    s = prs.slides.add_slide(BLANK)
    bar = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(10), Inches(0.83))
    bar.fill.solid(); bar.fill.fore_color.rgb = GREEN
    bar.line.fill.background(); bar.shadow.inherit = False
    tb = s.shapes.add_textbox(Inches(0.18), Inches(0.13), Inches(7.4), Inches(0.58))
    tf = tb.text_frame; tf.word_wrap = True; tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]
    r = p.add_run(); r.text = title
    r.font.size = Pt(19); r.font.bold = True; r.font.color.rgb = WHITE; r.font.name = FONT
    s.shapes.add_picture(LOGO, Inches(7.77), Inches(0.13), Inches(2.04), Inches(0.58))
    return s


def body(s, items, top, left=0.35, width=9.3, size=14, space=7):
    tb = s.shapes.add_textbox(Inches(left), Inches(top), Inches(width),
                              Inches(BODY_B - top))
    tf = tb.text_frame; tf.word_wrap = True
    first = True
    for it in items:
        lvl, txt = it if isinstance(it, tuple) else (0, it)
        p = tf.paragraphs[0] if first else tf.add_paragraph()
        first = False
        p.space_after = Pt(space if lvl == 0 else space - 3)
        p.alignment = PP_ALIGN.LEFT
        fs = Pt(size if lvl == 0 else size - 2)
        m = p.add_run(); m.text = "●  " if lvl == 0 else "–  "
        m.font.size = Pt(fs.pt * (0.72 if lvl == 0 else 1.0))
        m.font.name = FONT; m.font.color.rgb = INK
        for i, seg in enumerate(txt.split("**")):
            if seg == "":
                continue
            r = p.add_run(); r.text = seg
            r.font.size = fs; r.font.name = FONT; r.font.color.rgb = INK
            r.font.bold = (i % 2 == 1)
    return tb


def pic(s, path, left, top, width):
    return s.shapes.add_picture(path, Inches(left), Inches(top), width=Inches(width))


def cap(s, text, left, top, width, size=11):
    tb = s.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(0.4))
    tf = tb.text_frame; tf.word_wrap = True
    p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
    r = p.add_run(); r.text = text
    r.font.size = Pt(size); r.font.name = FONT; r.font.color.rgb = INK
    return tb


def note(s, t):
    s.notes_slide.notes_text_frame.text = t


# ------------------------------------------------------------------ 1 title
s = prs.slides.add_slide(BLANK)
s.background.fill.solid(); s.background.fill.fore_color.rgb = TEAL
tb = s.shapes.add_textbox(Inches(0.34), Inches(1.45), Inches(9.32), Inches(1.2))
tf = tb.text_frame; tf.word_wrap = True
p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
r = p.add_run(); r.text = "Reaction-Managed Yard Tool Interface"
r.font.size = Pt(30); r.font.bold = True; r.font.color.rgb = INK; r.font.name = FONT
tb2 = s.shapes.add_textbox(Inches(0.34), Inches(2.75), Inches(9.32), Inches(0.6))
p2 = tb2.text_frame.paragraphs[0]; p2.alignment = PP_ALIGN.CENTER
r2 = p2.add_run(); r2.text = "Vance Vanvolkenburgh"
r2.font.size = Pt(16); r2.font.bold = True; r2.font.color.rgb = INK; r2.font.name = FONT
s.shapes.add_picture(LOGO, Inches(-0.22), Inches(4.52), Inches(3.02), Inches(1.24))
note(s, "Good afternoon. My project is a yard tool interface for manual wheelchair "
        "users doing their own residential yard work. I am here to recommend one of "
        "three concepts to build in the spring.")

# ----------------------------------------------------------------- 2 agenda
s = bar_slide("Agenda")
body(s, ["Problem and the people it is for",
         "Needs assessment and the Kano picture",
         "State of the art, and what the patents cover",
         "PDS highlights",
         "Three concepts and how they were generated",
         "Screening: Pugh, then weighted",
         "Spring plan and critical path"], top=1.15, size=15, space=9)
note(s, "Seven stops. Most time on screening, because that is where the two methods "
        "disagree.")

# ---------------------------------------------------------------- 3 problem
s = bar_slide("The problem is the reaction, not the reach")
pic(s, F("fig1_problem.png"), 1.45, 1.00, 7.1)
cap(s, "Needs statement: a manual wheelchair user needs to operate a handheld powered "
       "yard tool on unimproved ground without losing chair stability or the use of "
       "both hands.", 0.6, 4.35, 8.8, size=11)
note(s, "Three constraints, and they are coupled. Reaction tips the chair about the "
        "casters. The envelope runs ground to hedge height from a seat that does not "
        "move. The hands are occupied. Solve one in isolation and you make another "
        "worse.")

# ------------------------------------------------------------- 4 population
s = bar_slide("Who it is for")
body(s, ["Manual chair users, full upper-limb function",
         "Independent residential yard maintenance",
         "Unimproved ground, slopes, soft soil",
         "Special considerations",
         (1, "Hands are the drivetrain, not just the end effector"),
         (1, "Trunk control and sensation vary; pressure risk is real"),
         (1, "The chair is the user's own and cannot be compromised")],
     top=1.00, size=12.5, space=5)
pic(s, F("fig2_task.png"), 1.95, 2.85, 6.1)
note(s, "In a manual chair the arms are the drivetrain. Anything loaded on them is "
        "taken out of mobility. Powered chair users change this calculus, and that is "
        "a stated boundary.")

# -------------------------------------------------------------------- 5 kano
s = bar_slide("Needs assessment")
pic(s, F("fig3_kano.png"), 0.4, 1.05, 9.2)
note(s, "Must-be is where this project lives. The care-provider interview ranked "
        "durability essential and cost lowest, and that cost ranking decides the "
        "screening result later.")

# ------------------------------------------------------------ 6 state of art
s = bar_slide("State of the art: change the garden, not the tool")
body(s, ["Raised beds: 2.5–3 ft high, 18 in max reach to center",
         "ADA-derived bed footprints, 48 × 32 in",
         "Long-reach manual tools (Easi-Grip set ≈ $200)",
         "Vertical planters, elevated boxes with knee clearance",
         "**The gap:** every existing solution is passive and manual.",
         "Nothing addresses a **powered** tool, its reaction, or chair stability."],
     top=1.00, size=12.5, space=5)
pic(s, F("fig11_sota.png"), 2.55, 3.15, 4.9)
note(s, "The accessible gardening literature is all about modifying the environment. "
        "The moment a motor is involved, it stops. That gap is what this project is "
        "aimed at.")

# ---------------------------------------------------------------- 7 patents
s = bar_slide("Patent landscape")
rows = [["Wheelchair mounting", "US 4913393, US 6390426, US 11865054",
         "Clamps to armrest and frame tubing"],
        ["Wheelchair work support", "US 4871154",
         "Arm clamped to the chair carrying a work holder"],
        ["Torque reaction", "US 4969625, US 10932552",
         "Telescoping arms that absorb tool reaction"]]
shp = s.shapes.add_table(len(rows) + 1, 3, Inches(0.4), Inches(1.15),
                         Inches(9.2), Inches(0.4 * (len(rows) + 1)))
tbl = shp.table
for i, w in enumerate((2.1, 3.1, 4.0)):
    tbl.columns[i].width = Emu(int(Inches(w)))
for i, h in enumerate(["Cluster", "Representative art", "Covers"]):
    c = tbl.cell(0, i); c.text = ""
    r = c.text_frame.paragraphs[0].add_run(); r.text = h
    r.font.size = Pt(12); r.font.bold = True; r.font.name = FONT
for j, row in enumerate(rows):
    for i, v in enumerate(row):
        c = tbl.cell(j + 1, i); c.text = ""
        r = c.text_frame.paragraphs[0].add_run(); r.text = v
        r.font.size = Pt(11.5); r.font.name = FONT
body(s, ["**White space:** reaction-handling joined to a chair, with the stability "
         "consequence engineered rather than ignored."], top=3.6, size=13)
note(s, "Both halves are well covered, separately. Nothing joins them, and nothing "
        "treats what the combination does to the chair's stability. That also makes "
        "mounting a solved-art problem, which matters in the screening.")

# -------------------------------------------------------------------- 8 PDS
s = bar_slide("PDS highlights")
body(s, ["Stability stated as a **delta**, not an absolute",
         (1, "Deployed tipping angle ≥ unmodified chair, per ISO 7176-1"),
         (1, "The standard gives a method, not a threshold, so the chair is the threshold"),
         "Regulatory path set by **labeling**, not by hardware",
         (1, "Consumer accessory (CPSC) or 21 CFR 890.5050, Class I"),
         "Transition time ≤ 2 s, one-handed, no-look",
         "Fits and removes **without a transfer**"], top=1.00, size=12, space=4)
pic(s, F("fig12_stability.png"), 1.6, 3.05, 6.8)
note(s, "ISO 7176-1 is a test method with no pass mark, so the requirement is "
        "self-referential: the user's own chair is the threshold. And whether this is "
        "a medical device depends on how it is labeled, not on what it is.")

# -------------------------------------------------------------- 9 interlock
s = bar_slide("Propel or operate; never both")
pic(s, F("fig10_interlock.png"), 0.35, 1.65, 9.3)
note(s, "The physics mostly settles it: both hands propel, the tool occupies one or "
        "two. But stopping at no, for safety, designs something that ends up in a "
        "garage. The target is the transition cost, not the prohibition.")

# ------------------------------------------------------- 10 concept generation
s = bar_slide("Concept generation")
pic(s, F("fig4_flow.png"), 0.35, 1.10, 9.3)
note(s, "Three functions gave three directions, and the directions are three answers "
        "to one question: where does the load go? SCAMPER against each produced the "
        "concepts.")

# ------------------------------------------------------------- 11-13 concepts
for fn, title, bullets, nt in [
 ("fig5_concept1.png", "Concept 1: Counterbalanced boom on the chair",
  ["Parallelogram boom, gas-spring counterbalance",
   "6061-T6 tube, machined axle-plate clamp",
   "Outrigger deploys with the boom",
   "Arms guide; they carry nothing"],
  "The outrigger deploys with the boom, so the thing that adds the reaction load also "
  "widens the base that resists it. The only concept that leaves the chair more stable "
  "than it found it."),
 ("fig6_concept2.png", "Concept 2: Ground-bearing monopod rest",
  ["Telescoping pole, ball joint at the top",
   "Aluminum tube, molded foot, stainless joint",
   "Nothing attaches to the chair",
   "Repositioned by hand for each work area"],
  "Weight and reaction go straight to the ground and the chair is untouched, so it "
  "fits every chair and costs least. The weakness is in the name: it is ground-bearing "
  "and the environment is unimproved ground."),
 ("fig7_concept3.png", "Concept 3: Body-braced yoke",
  ["Molded chest plate strapped to the backrest",
   "Gimbal routes reaction into the trunk",
   "Webbing and molded plate; lightest option",
   "Full freedom of reach"],
  "Lightest and cheapest, and it loads bony prominences in a population with variable "
  "sensation. It also routes the reaction through the highest point in the system, "
  "which is the worst place for tipping.")]:
    s = bar_slide(title)
    pic(s, F(fn), 0.3, 1.05, 5.3)
    body(s, bullets, top=1.65, left=5.85, width=3.9, size=11.5, space=8)
    note(s, nt)

# ------------------------------------------------------------- 14 screening
s = bar_slide("Screening")
pic(s, F("fig8_screening.png"), 0.35, 1.05, 9.3)
note(s, "One rating set, read three ways. The raw Pugh chart rejects Concept 1 at "
        "minus one. Weighted on the interview priorities, Concepts 1 and 2 tie at "
        "4.06. A tie is not a decision.")

# -------------------------------------------------------------- 15 decision
s = bar_slide("Why Concept 1")
body(s, ["Concept 1 loses on **mounting, stowage, cost**",
         (1, "All three are solved art, see the patent clusters"),
         "Concept 2 loses on **the foot, on soft sloping ground**",
         (1, "That is its load path. It does not retire."),
         "Remove the retireable criteria: **4.50 vs 3.94**",
         "Clinical input was decisive: cost ranked **lowest**"],
     top=1.00, size=12, space=4)
pic(s, F("fig13_retire.png"), 1.6, 3.00, 6.8)
note(s, "Which concept's weaknesses can engineering retire? Concept 1 loses on things "
        "the patent search says are solved art. Concept 2's weakness is its load path. "
        "Strip the retireable criteria and Concept 1 wins 4.50 to 3.94.")

# ------------------------------------------------------------ 16 spring plan
s = bar_slide("Spring plan")
pic(s, F("fig9_gantt.png"), 0.35, 1.20, 9.3)
note(s, "Fifteen weeks, about six on the bench. The critical path runs through the "
        "chair-geometry survey and the clamp interface, which is the weakness the "
        "screening identified. That fell out of the dependencies.")

# ----------------------------------------------------------------- 17 risks
s = bar_slide("Risks and what would change my mind")
body(s, ["**Top risk:** clamp interface across chair geometries",
         (1, "Retired by the week 1-5 fit survey, on the critical path"),
         "**Open:** stability gain is modeled, not measured",
         "**Limitation:** one clinical contact, pediatric unit",
         (1, "Transfers on durability and safety, not on this population"),
         "**Reverse the cost weighting and Concept 2 wins,** the ranking is one "
         "interview deep"], top=1.05, left=0.35, width=5.6, size=11.5, space=6)
pic(s, F("fig5_concept1.png"), 6.05, 1.60, 3.7)
note(s, "Three honest caveats. The clamp interface is first on the schedule. The "
        "stability gain is modeled, not measured. And the clinical input came from a "
        "population that is not this one. Thank you, happy to take questions.")

# ------------------------------------------------------------ 18 references
s = bar_slide("References")
COL1 = [
 "Dieter, G. E. and Schmidt, L. C. Engineering Design, 5th ed. McGraw-Hill, 2013. "
 "Chs. 3, 6, 7.",
 "ISO 7176-1:2014, Wheelchairs – Part 1: Determination of static stability.",
 "ISO 7176-2, Wheelchairs – Part 2: Determination of dynamic stability.",
 "ISO 14971, Medical devices – Application of risk management to medical devices.",
 "IEC 62841-1:2014, Electric motor-operated hand-held tools – Safety – Part 1.",
 "IEC 61058-2-6, Switches for electric motor-operated hand-held tools.",
 "21 CFR 890.5050, Daily activity assist device.",
 "21 CFR 801, Labeling; 21 CFR 803, Medical device reporting.",
 "Consumer Product Safety Act, 15 U.S.C. § 2051 et seq."]
COL2 = [
 "US Patent 4,913,393, Mounting for attachments to a wheelchair.",
 "US Patent 6,390,426, Device for mounting an accessory to a wheelchair.",
 "US Patent 11,865,054, Wheelchair mount apparatus.",
 "US Patent 4,871,154, Work holding device for handicapped persons.",
 "US Patent 4,969,625, Torque reaction tool support apparatus.",
 "US Patent 10,932,552, Reactionary tool holder device.",
 "Biddiss, E. and Chau, T. Upper limb prosthesis use and abandonment. Prosthetics "
 "and Orthotics International 31(3):236–257, 2007.",
 "National Health Interview Survey on Disability, manual wheelchair prevalence.",
 "Oregon State University Extension, EM 9403, Gardens are for Everyone.",
 "Ohio State AgrAbility and UC Davis Enabling Gardens, accessible bed dimensions.",
 "Site visit and care-provider interview, Kennedy Krieger Institute, November 2026."]
for col, (lf, wd) in zip((COL1, COL2), ((0.35, 4.5), (5.15, 4.6))):
    tb = s.shapes.add_textbox(Inches(lf), Inches(1.05), Inches(wd), Inches(4.1))
    tf = tb.text_frame; tf.word_wrap = True
    for i, it in enumerate(col):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.space_after = Pt(4)
        r = p.add_run(); r.text = it
        r.font.size = Pt(8.5); r.font.name = FONT; r.font.color.rgb = INK
note(s, "Backup slide, not presented.")

prs.save(f"{D}/Vvanvolkenburgh_PDR_Nutshells_Format.pptx")
print(f"saved: {len(prs.slides._sldIdLst)} slides")
