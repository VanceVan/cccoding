# -*- coding: utf-8 -*-
"""Module 14: Preliminary Design Review."""
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN

D = os.path.dirname(os.path.abspath(__file__))
INK = RGBColor(0x1A, 0x1A, 0x1A)
NAVY = RGBColor(0x1F, 0x3B, 0x73)
GREY = RGBColor(0x6E, 0x6E, 0x6E)
FONT = "Calibri"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
BLANK = prs.slide_layouts[6]


def slide(title, kicker=None):
    s = prs.slides.add_slide(BLANK)
    tb = s.shapes.add_textbox(Inches(0.8), Inches(0.5), Inches(11.7), Inches(0.9))
    tb.text_frame.word_wrap = True
    p = tb.text_frame.paragraphs[0]
    r = p.add_run(); r.text = title
    r.font.size = Pt(30); r.font.bold = True; r.font.color.rgb = NAVY; r.font.name = FONT
    p.alignment = PP_ALIGN.LEFT
    ln = s.shapes.add_shape(1, Inches(0.8), Inches(1.42), Inches(11.7), Pt(1.6))
    ln.fill.solid(); ln.fill.fore_color.rgb = NAVY; ln.line.fill.background()
    ln.shadow.inherit = False
    if kicker:
        kb = s.shapes.add_textbox(Inches(0.8), Inches(1.55), Inches(11.7), Inches(0.45))
        kb.text_frame.word_wrap = True
        kp = kb.text_frame.paragraphs[0]
        kr = kp.add_run(); kr.text = kicker
        kr.font.size = Pt(15); kr.font.italic = False; kr.font.color.rgb = INK; kr.font.name = FONT
        kp.alignment = PP_ALIGN.LEFT
    return s


def body(s, items, top=2.15, size=18, width=11.7, left=0.8):
    tb = s.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(7.5 - top - 0.5))
    tf = tb.text_frame; tf.word_wrap = True
    first = True
    for it in items:
        lvl, txt = (it if isinstance(it, tuple) else (0, it))
        p = tf.paragraphs[0] if first else tf.add_paragraph()
        first = False
        p.level = lvl
        p.space_after = Pt(11 if lvl == 0 else 6)
        p.alignment = PP_ALIGN.LEFT
        fs = Pt(size if lvl == 0 else size - 2.5)
        col = INK
        numbered = txt.lstrip("*")[:2].rstrip().endswith(".") and txt.lstrip("*")[:1].isdigit()
        m = p.add_run(); m.text = ("" if numbered else ("\u2022  " if lvl == 0 else "\u2013  "))
        m.font.size = fs; m.font.name = FONT; m.font.color.rgb = col
        for i, seg in enumerate(txt.split("**")):
            if seg == "":
                continue
            r = p.add_run(); r.text = seg
            r.font.size = fs; r.font.name = FONT; r.font.color.rgb = col
            r.font.bold = (i % 2 == 1)
    return tb


def note(s, t):
    s.notes_slide.notes_text_frame.text = t


def pic(s, path, left, top, width):
    s.shapes.add_picture(path, Inches(left), Inches(top), width=Inches(width))


def cap(s, t, left, top, width, align=PP_ALIGN.CENTER):
    tb = s.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(0.5))
    p = tb.text_frame.paragraphs[0]
    r = p.add_run(); r.text = t
    r.font.size = Pt(12); r.font.italic = False; r.font.color.rgb = INK; r.font.name = FONT
    p.alignment = align


def table(s, hdr, rows, widths, left, top, width, fs=12):
    from pptx.util import Emu
    n = len(hdr); r = len(rows) + 1
    gw = Inches(width)
    shp = s.shapes.add_table(r, n, Inches(left), Inches(top), gw, Inches(0.4 * r))
    tbl = shp.table
    tot = sum(widths)
    for i, w in enumerate(widths):
        tbl.columns[i].width = Emu(int(gw * w / tot))
    for i, t in enumerate(hdr):
        c = tbl.cell(0, i); c.text = ""
        p = c.text_frame.paragraphs[0]; run = p.add_run(); run.text = t
        run.font.size = Pt(fs); run.font.bold = True; run.font.name = FONT
    for j, row in enumerate(rows):
        for i, t in enumerate(row):
            c = tbl.cell(j + 1, i); c.text = ""
            p = c.text_frame.paragraphs[0]
            for k, seg in enumerate(str(t).split("**")):
                if seg == "": continue
                run = p.add_run(); run.text = seg
                run.font.size = Pt(fs); run.font.name = FONT
                run.font.bold = (k % 2 == 1)
    return tbl


from pugh import CRIT, ORDER, CONCEPTS, S, W, P1 as PUGH, WT, WT_PRACTICAL
from plan import ACT, ES, TF, T, CRIT as CPATH

F = lambda n: f"{D}/{n}"
NUM = lambda v: str(v).replace("-", "−")

# ------------------------------------------------------------------ 1 title
s = prs.slides.add_slide(BLANK)
tb = s.shapes.add_textbox(Inches(1.0), Inches(2.5), Inches(11.3), Inches(1.4))
tb.text_frame.word_wrap = True
p = tb.text_frame.paragraphs[0]
r = p.add_run(); r.text = "Reaction-Managed Yard Tool Interface"
r.font.size = Pt(44); r.font.bold = True; r.font.color.rgb = NAVY; r.font.name = FONT
cap(s, "Preliminary Design Review  |  EN.585.617 Rehabilitation Engineering",
    1.0, 3.95, 11.3, PP_ALIGN.LEFT)
cap(s, "Vance Van Volkenburgh", 1.0, 4.35, 11.3, PP_ALIGN.LEFT)
note(s, "Good afternoon. My project is a yard tool interface for manual wheelchair users. "
        "The short version of what I'll argue: the hard problem here is not reaching the "
        "work, it is what the tool does to the chair while you work.")

# ----------------------------------------------------------------- 2 agenda
s = slide("Agenda")
body(s, ["Problem and the people it is for",
         "Needs assessment and the Kano picture",
         "State of the art, and what the patents cover",
         "PDS highlights",
         "Three concepts and how they were generated",
         "Screening: Pugh, then weighted",
         "Spring plan and critical path"], top=2.1, size=20)
note(s, "Seven stops. I'll spend the most time on screening, because that is where the "
        "interesting disagreement is.")

# ---------------------------------------------------------------- 3 problem
s = slide("The problem is the reaction, not the reach")
pic(s, F("fig1_problem.png"), 1.5, 1.75, 10.3)
cap(s, "Needs statement: a manual wheelchair user needs to operate a handheld powered yard "
       "tool on unimproved ground without losing chair stability or the use of both hands.",
    1.0, 6.55, 11.3)
note(s, "Three constraints, and they are coupled. One, the tool's reaction force routes "
        "into the chair and tips it about the casters. Two, the working envelope runs from "
        "ground level to hedge height, from a seat that does not move. Three, the hands are "
        "occupied, so the user cannot propel and work at the same time. "
        "Solve any one in isolation and you make another worse, which is why the concepts "
        "later all address the load path rather than the reach.")

# ------------------------------------------------------------- 4 population
s = slide("Who it is for")
body(s, ["Manual chair users, full upper-limb function",
         "Independent residential yard maintenance",
         "Unimproved ground, slopes, soft soil",
         "Special considerations",
         (1, "Hands are the drivetrain, not just the end effector"),
         (1, "Trunk control and sensation vary; pressure risk is real"),
         (1, "The chair is the user's own and cannot be compromised")], top=2.05, size=17)
pic(s, F("fig2_task.png"), 3.3, 4.8, 6.7)
note(s, "I scoped deliberately to users with full upper-limb function, because it keeps the "
        "problem to the chair-tool interaction rather than adding a grasp problem on top. "
        "The important special consideration is the second one: in a manual chair the arms "
        "are the drivetrain. Anything I load the arms with, I take out of mobility. "
        "Powered chair users change this calculus, since a joystick leaves a hand free, and "
        "that is a stated boundary of this project rather than an oversight.")

# -------------------------------------------------------------------- 5 kano
s = slide("Needs assessment")
pic(s, F("fig3_kano.png"), 0.85, 1.85, 11.6)
note(s, "Needs sorted into the three Kano bands. The must-be band is where this project "
        "lives: not reducing the chair's tipping angle, and reaching a safe state when the "
        "hand leaves the tool. Nobody thanks you for those, and you fail instantly without "
        "them. "
        "The care-provider interview at Kennedy Krieger moved two things. Durability was "
        "ranked essential, which I had as mid-tier. And cost was ranked lowest, which "
        "surprised me, and which turns out to decide the entire screening result later.")

# ------------------------------------------------------------ 6 state of art
s = slide("State of the art: change the garden, not the tool")
body(s, ["Raised beds: 2.5–3 ft high, 18 in max reach to center",
         "ADA-derived bed footprints, 48 × 32 in",
         "Long-reach manual tools (Easi-Grip set ≈ $200)",
         "Vertical planters, elevated boxes with knee clearance"], top=2.05, size=17)
body(s, ["**The gap:** every existing solution is passive and manual.",
         "Nothing addresses a **powered** tool, its reaction, or chair stability."],
     top=3.95, size=17)
pic(s, F("fig11_sota.png"), 3.7, 5.0, 5.9)
note(s, "The accessible-gardening literature is consistent and it is all about modifying "
        "the environment: raise the bed, shorten the reach, lengthen the handle. "
        "That is a real and useful body of practice, and it is also the benchmark I have to "
        "beat, because my datum in the screening is exactly this: long-reach manual tools "
        "used from the chair. "
        "What is missing is any treatment of powered tools. The moment a motor is involved "
        "you get a reaction force, and the literature simply stops.")

# ---------------------------------------------------------------- 7 patents
s = slide("Patent landscape", "Two mature clusters, and nothing joining them")
table(s, ["Cluster", "Representative art", "Covers"],
      [["Wheelchair mounting", "US 4913393, US 6390426, US 11865054",
        "Clamps to armrest and frame tubing"],
       ["Wheelchair work support", "US 4871154",
        "Arm clamped to the chair carrying a work holder"],
       ["Torque reaction", "US 4969625, US 10932552",
        "Telescoping arms that absorb tool reaction"]],
      [1.5, 2.4, 2.6], 0.85, 2.2, 11.6, fs=13)
body(s, ["**White space:** reaction-handling joined to a chair, with the stability "
         "consequence engineered rather than ignored."], top=4.9, size=18)
note(s, "Both halves of my problem are well covered, separately. There is extensive art on "
        "clamping things to wheelchairs, going back to the late eighties. There is "
        "extensive industrial art on torque-reaction arms for powered tools. "
        "What I could not find is the intersection, and in particular nothing that treats "
        "what the combination does to the chair's stability. "
        "That matters commercially and it matters for my screening, as I will come back to: "
        "the mounting problem is solved art I can design around or license, which makes it a "
        "very different kind of weakness from a physics problem.")

# -------------------------------------------------------------------- 8 PDS
s = slide("PDS highlights", "The entries that are unusual for this product")
body(s, ["Stability stated as a **delta**, not an absolute",
         (1, "Deployed tipping angle ≥ unmodified chair, per ISO 7176-1"),
         (1, "The standard gives a method, not a threshold, so the chair is the threshold"),
         "Regulatory path set by **labeling**, not by hardware",
         (1, "Consumer accessory (CPSC) or 21 CFR 890.5050, Class I"),
         "Transition time ≤ 2 s, one-handed, no-look",
         "Fits and removes **without a transfer**"], top=2.0, size=16)
pic(s, F("fig12_stability.png"), 2.7, 4.95, 8.0)
note(s, "Four entries worth calling out. "
        "First, I could not write an absolute stability number, because ISO 7176-1 is a test "
        "method and does not set a pass mark. So the requirement is self-referential: "
        "measure the chair, then measure the chair with my device deployed, and the second "
        "number may not be worse. That is stricter than it sounds. "
        "Second, whether this is a medical device depends on how I label it, not on what it "
        "is. As a consumer accessory it sits with CPSC. Labeled for medical purposes it "
        "becomes a daily activity assist device, Class I, 510(k) exempt. "
        "Third and fourth come straight from the user: if it takes a transfer to fit, it "
        "will not be used.")

# ------------------------------------------------------------- 9 the interlock
s = slide("Propel or operate, never both")
pic(s, F("fig10_interlock.png"), 0.9, 2.1, 11.5)
note(s, "I was asked whether the user should be able to move the chair while running the "
        "tool. My answer is no, and I want to be precise about why, because the easy answer "
        "is the wrong one. "
        "The physics mostly settles it: a manual chair user propels with both hands and a "
        "handheld tool occupies one or two, so simultaneous operation is not really "
        "available. Add a slope and a caster dropping into a hole and you have the tip-over "
        "case. "
        "But answering just 'no, for safety' is how you get a device abandoned in a garage, "
        "because if every few feet of lawn edge costs a stop-stow-propel-redeploy cycle, a "
        "forty minute job becomes unusable. "
        "So the design target is not the ban, it is the transition cost. Interlock the tool "
        "to the wheel locks, then spend the engineering on making the whole cycle "
        "one-handed and under two seconds. That requirement applies to all three concepts.")

# ------------------------------------------------------- 10 concept generation
s = slide("Concept generation")
pic(s, F("fig4_flow.png"), 0.75, 2.0, 11.8)
note(s, "Functional decomposition first: react the tool load, position the tool in the "
        "envelope, and transition between working and propelling. Those three functions "
        "gave three directions for where the load can go, and SCAMPER against each "
        "direction produced the concepts. "
        "The directions are mutually exclusive in a useful way: carry it on the chair, route "
        "it to the ground, or reduce it at source. Everything downstream is a consequence of "
        "that one choice about the load path.")

# --------------------------------------------------------------- 11-13 concepts
for fn, title, kick, bullets, nt in [
 ("fig5_concept1.png", "Concept 1: Counterbalanced boom on the chair",
  "Direction A: carry it on the chair",
  ["Parallelogram boom, gas-spring counterbalance",
   "6061-T6 tube, machined axle-plate clamp",
   "Outrigger deploys with the boom",
   "Arms guide; they carry nothing"],
  "A parallelogram linkage clamped at the axle plate, counterbalanced by a gas spring, so "
  "the tool floats at working height and the arms only steer it. Bent 6061-T6 tube, a "
  "machined clamp, an off-the-shelf gas spring. "
  "The important move is the outrigger: it deploys with the boom, so the thing that adds "
  "the reaction load also widens the base that resists it. This is the only concept that "
  "makes the chair more stable than it was."),
 ("fig6_concept2.png", "Concept 2: Ground-bearing monopod rest",
  "Direction B: route the force to the ground",
  ["Telescoping pole, ball joint at the top",
   "Aluminum tube, molded foot, stainless joint",
   "Nothing attaches to the chair",
   "Repositioned by hand for each work area"],
  "A telescoping pole with a wide foot and a ball joint at the top. Weight and reaction go "
  "straight to the ground and the chair is untouched, which also means it fits every chair "
  "ever made and costs the least to build. "
  "The weakness is in the name: it is ground-bearing, and my service environment is "
  "unimproved ground. A foot on soft soil or a slope is the whole concept's load path."),
 ("fig7_concept3.png", "Concept 3: Body-braced yoke",
  "Direction C: reduce the force the arms see",
  ["Molded chest plate strapped to the backrest",
   "Gimbal routes reaction into the trunk",
   "Webbing and molded plate; lightest option",
   "Full freedom of reach"],
  "A gimbal on a chest plate, strapped to the backrest posts, borrowed from camera "
  "stabilizer vests and fishing gimbal belts. It is the lightest and cheapest option and it "
  "leaves reach completely free. "
  "It also applies sustained load over the trunk and bony prominences, in a population with "
  "variable trunk control and variable sensation. I researched pressure injuries earlier in "
  "this course, and this is precisely the mechanism. That is why it scores a one on trunk "
  "loading, and it is the reason the concept loses.")]:
    s = slide(title, kick)
    pic(s, F(fn), 0.75, 2.05, 6.9)
    body(s, bullets, top=2.4, size=16, left=8.0, width=4.6)
    note(s, nt)

# --------------------------------------------------------------- 14 screening
s = slide("Screening", "Same ratings, three ways of reading them")
pic(s, F("fig8_screening.png"), 0.75, 2.1, 11.8)
note(s, "One rating set, ten criteria, scored one to five against a datum of long-reach "
        "manual tools. The Pugh signs are derived from those same ratings, so the chart and "
        "the matrix cannot contradict each other. "
        "Left panel, the raw Pugh chart: Concept 1 scores minus one. The chart rejects my "
        "eventual winner. It loses on five criteria, and it counts each criterion equally. "
        "Middle panel, weighted on the interview's priorities: Concept 1 and Concept 2 tie "
        "at four point zero five. The weighting closes the gap but will not break the tie. "
        "Right panel is the argument I actually want to make, and it is the next slide.")

# ------------------------------------------------------------- 15 the decision
s = slide("Why Concept 1", "Not all weaknesses are the same kind of weakness")
body(s, ["Concept 1 loses on **mounting, stowage, cost**",
         (1, "All three are solved art; see the patent clusters"),
         "Concept 2 loses on **the foot, on soft sloping ground**",
         (1, "That is its load path. It does not retire."),
         "Remove the retireable criteria: **4.50 vs 3.94**",
         "Clinical input was decisive: cost ranked **lowest**"], top=2.05, size=16)
pic(s, F("fig13_retire.png"), 2.2, 4.5, 8.8)
note(s, "A tie at four-oh-five is not a decision, so I asked a different question: which "
        "concept's weaknesses can engineering retire? "
        "Concept 1 loses on fitting the user's chair, on stowed size, and on cost. The "
        "patent search says wheelchair mounting is mature, well-trodden art. Those are "
        "schedule and money problems. "
        "Concept 2's weakness is that its entire load path terminates in a foot on soft, "
        "sloping, unimproved ground. No amount of design retires that, because it is the "
        "concept. "
        "Strip the three retireable criteria and Concept 1 wins four-five-oh to three-nine-"
        "four. "
        "And I want to flag how much the clinical interview did here. Had cost carried the "
        "weight a consumer product would give it, Concept 2 wins outright. The care "
        "provider ranking cost lowest is the single input that changed the answer.")

# -------------------------------------------------------------- 16 spring plan
s = slide("Spring plan", f"{T} weeks, critical path A → B → D → F → G → I → J → L → M")
pic(s, F("fig9_gantt.png"), 0.75, 1.95, 11.8)
note(s, "Fifteen weeks, with about six of them on the bench, which matches the course's "
        "own expectation for the second semester. "
        "The thing I want you to notice is where the critical path runs. B and D are the "
        "chair-geometry fit survey and the clamp interface design. The critical path runs "
        "straight through the weakness the screening identified. That is not a coincidence "
        "I engineered; it fell out of the dependencies, and it tells me the schedule is "
        "pointed at the right risk. "
        "Float is thin everywhere except the stability test plan, which has seven weeks and "
        "is the obvious place to borrow resource from.")

# ------------------------------------------------------------------- 17 close
s = slide("Risks and what would change my mind")
body(s, ["**Top risk:** clamp interface across chair geometries",
         (1, "Retired by the week 1–5 fit survey, on the critical path"),
         "**Open:** stability gain is modeled, not measured",
         "**Limitation:** one clinical contact, pediatric unit",
         (1, "Transfers on durability and safety, not on this population"),
         "**Reverse the cost weighting and Concept 2 wins.** The ranking is "
         "one interview deep"], top=2.1, size=17, width=7.2)
pic(s, F("fig5_concept1.png"), 8.1, 2.4, 4.4)
cap(s, "Selected concept", 8.1, 5.5, 4.4)
note(s, "Three honest caveats. "
        "The clamp interface is the top risk and the schedule already puts it first. "
        "The stability claim is modeled and not yet measured. Week ten is when it becomes "
        "a fact or a problem. "
        "And my clinical input came from one care provider on a pediatric neurobehavioral "
        "unit, which is not this user population. The durability and safe-unsupervised-use "
        "themes transfer; a ranking of needs for adult wheelchair users doing yard work "
        "really should come from adult wheelchair users doing yard work, and that is the "
        "first thing I would add. "
        "Thank you. I am happy to take questions.")

# ------------------------------------------------------------- 18 references
def refblock(sl, left, top, width, groups, size=10.5):
    tb = sl.shapes.add_textbox(Inches(left), Inches(top), Inches(width),
                               Inches(7.5 - top - 0.4))
    tf = tb.text_frame; tf.word_wrap = True
    first = True
    for head, items in groups:
        p = tf.paragraphs[0] if first else tf.add_paragraph()
        first = False
        p.space_before = Pt(0 if p is tf.paragraphs[0] else 9)
        p.space_after = Pt(3)
        hr = p.add_run(); hr.text = head
        hr.font.size = Pt(size + 0.5); hr.font.bold = True
        hr.font.name = FONT; hr.font.color.rgb = NAVY
        for it in items:
            q = tf.add_paragraph()
            q.space_after = Pt(2)
            q.level = 1
            r = q.add_run(); r.text = it
            r.font.size = Pt(size); r.font.name = FONT; r.font.color.rgb = INK
    return tb


s = slide("References")
refblock(s, 0.8, 1.95, 6.0, [
    ("Textbook", [
        "Dieter, G. E. and Schmidt, L. C. Engineering Design, 5th ed. "
        "McGraw-Hill, 2013. Chs. 3, 6, 7."]),
    ("Standards", [
        "ISO 7176-1:2014, Wheelchairs – Part 1: Determination of static stability",
        "ISO 7176-2, Wheelchairs – Part 2: Determination of dynamic stability",
        "ISO 14971, Medical devices – Application of risk management",
        "IEC 62841-1:2014, Electric motor-operated hand-held tools – Safety",
        "IEC 61058-2-6, Switches for electric motor-operated hand-held tools"]),
    ("Regulations", [
        "21 CFR 890.5050, Daily activity assist device (Class I)",
        "21 CFR 801, Labeling;  21 CFR 803, Medical device reporting",
        "Consumer Product Safety Act (alternative consumer pathway)"]),
])
refblock(s, 7.0, 1.95, 5.5, [
    ("Patents reviewed", [
        "US 4913393  Mounting for attachments to a wheelchair",
        "US 6390426  Device for mounting an accessory to a wheelchair",
        "US 11865054  Wheelchair mount apparatus",
        "US 4871154  Work holding device for handicapped persons",
        "US 4969625  Torque reaction tool support apparatus",
        "US 10932552  Reactionary tool holder device"]),
    ("Literature and data", [
        "Biddiss, E. and Chau, T. Upper limb prosthesis use and abandonment. "
        "Prosthetics and Orthotics International 31(3):236–257, 2007.",
        "National Health Interview Survey on Disability – manual wheelchair "
        "prevalence"]),
    ("Benchmarking", [
        "Oregon State University Extension, EM 9403, Gardens are for Everyone",
        "Ohio State AgrAbility and UC Davis Enabling Gardens – accessible bed "
        "dimensions and reach"]),
    ("Clinical input", [
        "Site visit and care-provider interview, Kennedy Krieger Institute, "
        "Baltimore, November 2026"]),
])
note(s, "Backup slide. Not presented; it is here so the sources are on the record "
        "and available in Q and A.")

prs.save(f"{D}/Vvanvolkenburgh_Preliminary_Design_Review.pptx")
print(f"deck saved: {len(prs.slides.__iter__.__self__._sldIdLst)} slides")
