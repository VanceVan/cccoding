# -*- coding: utf-8 -*-
"""Fills the supplied Product Design Specification template.

Targets are stated as targets. Where a number is the author's assumption
rather than a measured or sourced value it is marked [A]; where it comes from
an earlier module or a cited source it carries the reference.
"""
import os, copy
from docx import Document
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from plan import T as SPRING_WEEKS

D = os.path.dirname(os.path.abspath(__file__))
doc = Document(f"{D}/Product_Design_Specification_Template.docx")
GREY = RGBColor(0x6E, 0x6E, 0x6E)
EM = "—"; DEG = "°"; LE = "≤"; GE = "≥"; MU = "×"
ARR = "→"; BI = "↔"


def _para_after(anchor, text, size=10.5, italic=False, bullet=False, color=None):
    p = copy.deepcopy(anchor._p)
    for child in list(p):
        if child.tag == qn('w:r'):
            p.remove(child)
    np = doc.paragraphs[0].__class__(p, anchor._parent)
    np.style = doc.styles['Normal']
    np.paragraph_format.space_before = Pt(2)
    np.paragraph_format.space_after = Pt(4)
    np.paragraph_format.line_spacing = 1.05
    if bullet:
        np.paragraph_format.left_indent = Pt(22)
        np.paragraph_format.first_line_indent = Pt(-11)
        text = "•  " + text
    import re
    for tok in re.split(r'(\*\*[^*]+\*\*)', text):
        if not tok:
            continue
        r = np.add_run(tok[2:-2] if tok.startswith('**') else tok)
        r.bold = tok.startswith('**')
        r.italic = italic
        r.font.size = Pt(size)
        r.font.name = 'Calibri'
        if color is not None:
            r.font.color.rgb = color
    anchor._p.addnext(np._p)
    return np


def fill(label, items):
    """Insert content after the paragraph whose text is `label`."""
    for p in doc.paragraphs:
        if p.text.strip() == label:
            if p.style.name not in ("Heading 2",):
                p.style = doc.styles['Heading 2']
            for it in reversed(items):
                if isinstance(it, tuple):
                    kind, val = it
                    if kind == "b":
                        _para_after(p, val, bullet=True)
                    elif kind == "n":
                        _para_after(p, val, size=9.5, italic=True, color=GREY)
                    elif kind == "t":
                        _table_after(p, val)
                else:
                    _para_after(p, it)
            return p
    raise KeyError(label)


def _table_after(anchor, rows_in):
    hdr, rows, widths = rows_in
    t = doc.add_table(rows=1, cols=len(hdr))
    t.alignment = WD_TABLE_ALIGNMENT.CENTER; t.autofit = False
    bd = OxmlElement('w:tblBorders')
    for side in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        e = OxmlElement('w:' + side)
        e.set(qn('w:val'), 'single'); e.set(qn('w:sz'), '4')
        e.set(qn('w:space'), '0'); e.set(qn('w:color'), 'AAAAAA')
        bd.append(e)
    t._tbl.tblPr.append(bd)
    mar = OxmlElement('w:tblCellMar')
    for side, v in (('left', '60'), ('right', '60'), ('top', '30'), ('bottom', '30')):
        e = OxmlElement('w:' + side); e.set(qn('w:w'), v); e.set(qn('w:type'), 'dxa')
        mar.append(e)
    t._tbl.tblPr.append(mar)
    tot = sum(widths); widths = [w * 6.5 / tot for w in widths]
    g = t._tbl.find(qn('w:tblGrid'))
    if g is not None:
        t._tbl.remove(g)
    g = OxmlElement('w:tblGrid')
    for w in widths:
        gc = OxmlElement('w:gridCol'); gc.set(qn('w:w'), str(int(w * 1440))); g.append(gc)
    t._tbl.tblPr.addnext(g)
    for i, h in enumerate(hdr):
        c = t.rows[0].cells[i]; c.text = ''
        rr = c.paragraphs[0].add_run(h)
        rr.bold = True; rr.font.size = Pt(9); rr.font.name = 'Calibri'
        c.paragraphs[0].paragraph_format.space_after = Pt(1)
        sh = OxmlElement('w:shd'); sh.set(qn('w:val'), 'clear'); sh.set(qn('w:fill'), 'EDEFF2')
        c._tc.get_or_add_tcPr().append(sh)
    for row in rows:
        cs = t.add_row().cells
        for i, v in enumerate(row):
            c = cs[i]; c.text = ''
            pp = c.paragraphs[0]; pp.paragraph_format.space_after = Pt(1)
            import re
            for tok in re.split(r'(\*\*[^*]+\*\*)', str(v)):
                if not tok:
                    continue
                rr = pp.add_run(tok[2:-2] if tok.startswith('**') else tok)
                rr.bold = tok.startswith('**')
                rr.font.size = Pt(9); rr.font.name = 'Calibri'
    for r_ in t.rows:
        for i, w in enumerate(widths):
            r_.cells[i].width = Inches(w)
        cant = OxmlElement('w:cantSplit'); cant.set(qn('w:val'), 'true')
        r_._tr.get_or_add_trPr().append(cant)
    th = OxmlElement('w:tblHeader'); th.set(qn('w:val'), 'true')
    t.rows[0]._tr.get_or_add_trPr().append(th)
    anchor._p.addnext(t._tbl)
    sp = _para_after(anchor, "", size=4)
    return t


# ============================================================ title block
doc.paragraphs[0].runs[0].text = "Product Design Specification"
doc.paragraphs[1].runs[0].text = \
    "Reaction-Managed Yard Tool Interface  |  585.617 Rehabilitation Engineering  |  " \
    "Vance Van Volkenburgh"

# ====================================================== Product Identification
fill("Product Name:", [
 "**Reaction-Managed Yard Tool Interface** (working name). A chair-mounted, "
 "counterbalanced boom with a deployable outrigger that lets a manual wheelchair user "
 "operate a handheld powered yard tool without the tool's reaction load passing through "
 "the arms or reducing the chair's stability."])

fill("Basic Functions:", [
 "Stated as pure functions, from the functional decomposition that drove concept "
 "generation:",
 ("b", "**React the tool load.** Carry the tool's weight and its reaction torque into "
       "structure rather than into the user's arms or the chair's tipping axis."),
 ("b", "**Position the tool within the working envelope.** Present the tool anywhere "
       "from ground level to hedge height without the user repositioning the chair."),
 ("b", "**Transition between working and propelling.** Free both hands for propulsion, "
       "and return to work, quickly and without looking."),
 ("n", "The third function is why the product exists at all: in a manual chair the arms "
       "are the drivetrain, so any load placed on them is taken out of mobility.")])

fill("Special Features:", [
 ("b", "**Outrigger deploys with the boom.** The element that adds the reaction load "
       "also widens the base that resists it, so deployment improves stability rather "
       "than spending it."),
 ("b", "**Wheel-lock interlock.** The tool cannot be energised unless the chair's wheel "
       "locks are set. No system state permits propelling with a live tool."),
 ("b", "**Gas-spring counterbalance.** The tool floats at working height; the hands "
       "steer rather than support."),
 ("b", "**Chair-agnostic clamp interface.** Fits the chair the user already owns, with "
       "no modification to the chair and no transfer required to fit or remove it."),
 ("b", "**One interface, several tool heads.** A single dock accepts more than one "
       "handheld tool.")])

fill("Key Performance Targets:", [
 ("t", (["#", "Target", "Verification"],
        [["1", "Rearward tipping angle with the system deployed " + GE + " that of the "
               "unmodified chair", "Measured per **ISO 7176-1**, bare chair and deployed, "
               "same occupant and loading"],
         ["2", "Work " + BI + " propel transition " + LE + " **2.0 s**, one-handed, "
               "without looking down [A]", "Timed trial, 20 cycles, users from the "
               "target population"],
         ["3", "Working envelope: ground level to **1.8 m**, no chair repositioning [A]",
          "Reach map against the deployed geometry"],
         ["4", "Peak hand force to deploy or stow " + LE + " **30 N** [A]",
          "Instrumented handle, 95th-percentile of trials"],
         ["5", "Reaction torque reacted into structure " + GE + " **15 N" + "·" +
               "m** [A]", "Static load test at the tool dock"],
         ["6", "System mass " + LE + " **4.5 kg** installed [A]",
          "Weighed assembly"],
         ["7", "Fit and removal without a transfer, " + LE + " **60 s**, no tools [A]",
          "Timed trial from the seated position"],
         ["8", "Tool cannot energise with wheel locks released",
          "Functional test of the interlock across all states"]],
        [0.35, 3.6, 2.9])),
 ("n", "[A] marks a target set by the author as a design assumption rather than measured "
       "or sourced. Target 1 is written as a delta because ISO 7176-1 supplies a test "
       "method and no pass threshold — so the user's own chair is the threshold. "
       "Target 2 comes from the concept screening: it is the requirement that keeps the "
       "no-simultaneous-operation rule from making the product unusable.")])

fill("Service Environment:", [
 "Independent residential yard maintenance, outdoors, on unimproved ground.",
 ("b", "Surfaces: turf, bare soil, mulch, gravel; soft and uneven underfoot."),
 ("b", "Grades up to approximately **10" + DEG + "** [A] in a typical residential lot."),
 ("b", "Temperature " + EM + "10 to 40 " + DEG + "C; rain, dew, irrigation; UV exposure."),
 ("b", "Airborne debris: grass clippings, soil, wood chips, abrasive dust."),
 ("b", "Stored unheated in a garage or shed; transported in a passenger vehicle "
       "alongside the folded chair."),
 ("n", "The service environment is what disqualified the ground-bearing concept in "
       "screening: a foot bearing on soft, sloping ground is a load path this "
       "environment does not reliably support.")])

fill("Required Training:", [
 ("b", "**Initial fitting:** one-time clamp adjustment to the user's chair, "
       "approximately 15 minutes, performed by the user or a supplier technician [A]. "
       "No clinician prescription or fitting is assumed for the baseline product."),
 ("b", "**Operation:** under 15 minutes [A]. The interlock is self-teaching — the "
       "tool simply will not run until the wheel locks are set."),
 ("b", "**Materials:** printed quick-start card, full instructions for use, and a short "
       "video. Warnings for slope limits and for operating with the outrigger stowed."),
 ("n", "Training burden is kept low deliberately: device abandonment correlates with "
       "effort and complexity as well as with cost.")])

# ======================================================= Key Project Deadlines
fill("Time to Complete Project:", [
 f"**{SPRING_WEEKS} weeks** of spring-semester effort for detail design, fabrication and "
 "test, of which roughly six weeks are on the bench. Schedule and critical path were "
 "developed with the Critical Path Method.",
 ("b", "Critical path: finalise requirements " + ARR + " chair-geometry fit survey " +
       ARR + " clamp interface design " + ARR + " procurement " + ARR +
       " boom fabrication " + ARR + " assembly " + ARR + " stability test " + ARR +
       " rework " + ARR + " final report."),
 ("n", "The critical path runs through the clamp interface, which is also the weakness "
       "the concept screening identified. The schedule is therefore pointed at the "
       "project's largest risk rather than around it.")])

fill("Fixed Project Deadlines:", [
 ("t", (["Date", "Deliverable"],
        [["14 Dec 2026", "Preliminary Design Review presented; this PDS submitted"],
         ["Spring, week 5", "Clamp interface design frozen (end of the critical-path "
                            "design phase)"],
         ["Spring, week 10", "Prototype assembled; ISO 7176-1 stability testing begins"],
         ["Spring, week 12", "Stability and transition-time results in hand"],
         ["Spring, week 15", "Final report and demonstration"]],
        [1.3, 5.2])),
 ("n", "Spring milestones are expressed as week offsets because the academic calendar "
       "dates were not fixed at the time of writing.")])

# ========================================================= Physical Description
fill("Key Subcomponents:", [
 ("t", (["", "Subcomponent", "Function"],
        [["S1", "Axle-plate clamp interface", "Reacts all loads into the chair frame; "
                                              "the chair-agnostic element"],
         ["S2", "Parallelogram boom", "Maintains tool attitude through its travel"],
         ["S3", "Gas-spring counterbalance", "Supports tool weight so the arms only guide"],
         ["S4", "Deployable outrigger", "Extends the rearward contact; preserves the "
                                        "tipping angle"],
         ["S5", "Tool dock and wheel-lock interlock", "Stow, release, and the "
                                                      "energise permissive"],
         ["S6", "Tool head adapter", "Accepts more than one handheld tool"]],
        [0.4, 2.3, 4.0]))])

fill("Dimensions and Form-Factor:", [
 ("b", "**Stowed:** within the chair's own footprint, adding no more than **100 mm** to "
       "overall width [A], so doorway and vehicle clearance is unaffected."),
 ("b", "**Deployed reach:** tool centre reaches **0 to 1.8 m** above ground and up to "
       "**0.9 m** forward of the footplate [A]."),
 ("b", "**Outrigger:** extends the rearward ground contact by **150 to 250 mm** [A]; "
       "the value is set by the stability model, not chosen."),
 ("b", "**Clamp fit range:** round frame tube **20 to 32 mm** outside diameter [A]. The "
       "spring fit survey exists to replace this assumption with measured data.")])

fill("Material:", [
 ("t", (["Subcomponent", "Material", "Why"],
        [["Boom (S2)", "6061-T6 aluminium tube", "Stiffness per unit mass; bendable; "
                                                 "corrosion resistant unpainted"],
         ["Clamp (S1)", "Machined 6061-T6 with stainless hardware", "Load path; galvanic "
                                                                    "compatibility"],
         ["Pins, fasteners", "304 stainless", "Outdoor exposure, wet and abrasive"],
         ["Counterbalance (S3)", "Catalogue gas spring", "Standard part; no bespoke "
                                                         "pressure vessel"],
         ["Dock (S5)", "Glass-filled nylon", "Mouldable, impact tolerant, electrically "
                                             "isolating"],
         ["Outrigger foot (S4)", "TPU over-mould", "Grip on turf without marking paving"]],
        [1.5, 2.2, 3.0])),
 ("n", "No material in contact with the user is skin-contact critical for longer than "
       "incidental handling, so biocompatibility testing is not anticipated.")])

fill("Weight:", [
 ("b", "**Installed system " + LE + " 4.5 kg** [A], of which the boom assembly is " +
       LE + " 2.0 kg."),
 ("b", "Governed by two separate limits: it must be liftable one-handed from the seated "
       "position to fit and remove, and every kilogram added above the axle reduces the "
       "stability margin the outrigger is there to protect."),
 ("n", "Mass is a target, not a prediction. It is the first thing the spring detail "
       "design will push back on.")])

# ======================================================= Financial Requirements
fill("Pricing:", [
 ("b", "**Target retail " + LE + " $450** [A]."),
 ("b", "**Target manufactured cost " + LE + " $150** [A] at an initial volume of a few "
       "hundred units."),
 ("b", "Benchmark: a long-reach adaptive hand tool set sells for approximately **$200**, "
       "and that set is the datum this product must beat on capability."),
 ("n", "Cost was ranked lowest of the priorities in the care-provider interview, which "
       "is the single input that decided the concept selection. That ranking came from "
       "one clinical contact and should be re-tested with the target population before "
       "it is relied on commercially.")])

# ====================================================== Market Identification
fill("Description of Target Market and Size:", [
 "Adults who use a **manual** wheelchair, have full upper-limb function, live in "
 "detached housing with a yard, and maintain that yard themselves.",
 ("t", (["Step", "Figure", "Basis"],
        [["US wheelchair users, all types", "≈ 3.2 million", "Published prevalence "
                                                                  "estimate"],
         ["Manual wheelchair users", "≈ 1.5 million", "National Health Interview "
                                                           "Survey on Disability"],
         ["In detached housing with a yard", "≈ 0.9 million [A]", "60 % assumed"],
         ["Full upper-limb function", "≈ 0.6 million [A]", "65 % of the above assumed"],
         ["Do their own yard maintenance", "≈ 120,000 [A]", "20 % of the above assumed"]],
        [2.6, 1.5, 2.6])),
 ("n", "Only the first two rows are sourced. The remaining three are the author's "
       "assumptions, shown as a funnel so that a reader can substitute better numbers "
       "without re-deriving the result. Replacing these assumptions with survey data is "
       "a named open item.")])

fill("Anticipated Market Demand:", [
 ("b", "Serviceable obtainable market of roughly **120,000** households [A] on the funnel "
       "above, against which a first-year unit volume in the low hundreds is the planning "
       "assumption for a student-scale or small-firm launch."),
 ("b", "Demand is seasonal, concentrated in spring and early summer, which matters for "
       "inventory more than for design."),
 ("b", "Demand is **not** believed to be reimbursement-driven. Yard maintenance is "
       "unlikely to be funded as a medical necessity, which points the product at the "
       "consumer channel and away from the prescription channel.")])

fill("Competing Products:", [
 "The existing solution space modifies the garden rather than the tool, and all of it is "
 "passive and manual.",
 ("b", "**Raised beds** at 2.5 to 3 ft, with an 18 in maximum reach to bed centre and "
       "ADA-derived footprints around 48 " + MU + " 32 in."),
 ("b", "**Long-reach and telescoping hand tools**, e.g. an adaptive long-reach set at "
       "approximately $200."),
 ("b", "**Vertical planters and elevated boxes** with knee clearance."),
 ("b", "**Hired help** — the honest incumbent, and the one with the largest share."),
 ("n", "No competing product addresses a powered tool, its reaction force, or the effect "
       "of either on chair stability. That gap is the product's reason to exist, and the "
       "patent search found the same gap in the art.")])

# ========================================================== Life Cycle Targets
fill("Useful Life and Shelf Life:", [
 ("b", "**Useful life: 5 seasons** [A] of typical residential use."),
 ("b", "**Deploy/stow cycles: 5,000** without loss of interlock function or detectable "
       "boom play [A]."),
 ("b", "**Shelf life:** no shelf-life-limited item except the gas spring, which is "
       "specified as a user-replaceable catalogue part for exactly this reason.")])

fill("Cost of Installation and Operation:", [
 ("b", "**Installation: $0.** User-installed with no tools and no chair modification."),
 ("b", "**Operation: $0.** No consumables, no battery, no electrical supply. The "
       "interlock is mechanical or passively switched and draws no power."),
 ("n", "Keeping operating cost at zero is deliberate: the product must not create a "
       "recurring expense for a population in which cost already drives abandonment.")])

fill("Maintenance Schedule and Location:", [
 ("b", "**Seasonal (user):** rinse and dry, inspect the outrigger foot for wear, check "
       "clamp torque, confirm the interlock inhibits the tool with the locks released."),
 ("b", "**At 5 years or on loss of counterbalance force (user):** replace the gas spring, "
       "a catalogue part."),
 ("b", "**No return-to-base service.** There is no depot step, no calibration, and no "
       "scheduled professional servicing."),
 ("n", "Any maintenance that requires a transfer out of the chair, or a trip to a "
       "supplier, is treated as a design failure rather than a service plan.")])

fill("Reliability:", [
 ("b", "**Interlock is the critical function.** Its failure mode of concern is "
       "fail-permissive — allowing the tool to run with the locks released — and "
       "the design intent is that it fails to the inhibit state."),
 ("b", "**Structural:** no permanent set or detectable play after 5,000 deploy cycles "
       "and after a static load of 2 " + MU + " the rated reaction torque [A]."),
 ("b", "**Outrigger:** must deploy on every cycle; a jam that leaves it stowed while the "
       "boom deploys is the highest-severity hazard in the risk file and requires a "
       "mechanical interlock between the two."),
 ("n", "Risk management to follow ISO 14971, with the hazard analysis begun in spring "
       "week 1 alongside the stability model.")])

fill("End-of-life Strategy:", [
 ("b", "Aluminium and stainless subcomponents are separable and recyclable through "
       "ordinary scrap streams."),
 ("b", "The gas spring must be depressurised before disposal; instructions for use will "
       "say so, and the part is designed to be removed without cutting."),
 ("b", "**No battery and no electronics of consequence**, so the product does not enter "
       "the e-waste stream — one of the quieter advantages of the selected concept "
       "over the alternatives considered."),
 ("b", "The clamp interface is the part most likely to be reused if the user changes "
       "chairs; it is specified as separable for that reason.")])

# =========================================== Social, Political, Legal
fill("Safety and Environmental Regulations:", [
 "The regulatory path is set by **labelling and intended use**, not by the hardware, and "
 "the two available paths are genuinely different:",
 ("b", "**As a consumer accessory**, with no therapeutic claims: a consumer product under "
       "**CPSC** jurisdiction. The handheld power tool it attaches to carries its own "
       "obligations, which this product must not defeat."),
 ("b", "**If labelled for medical purposes** to assist a person to perform a specific "
       "task: a **daily activity assist device, 21 CFR 890.5050, Class I**, exempt from "
       "premarket notification subject to the limitations of 890.9, and GMP-exempt except "
       "for records and complaint files. General controls still apply: establishment "
       "registration, device listing, labelling under 21 CFR 801, and medical device "
       "reporting under 21 CFR 803."),
 "**Decision for this project: the Class I medical path.** It costs little, since the "
 "device is 510(k)-exempt either way, and it keeps the complaint-file and adverse-event "
 "reporting machinery in place for a product whose foreseeable failure is a tip-over "
 "injuring a user who cannot easily self-recover.",
 ("n", "Writing the labelling to avoid the medical column while knowing the real buyers "
       "are disabled users would be cheaper and is the ethical issue this project "
       "explicitly declines.")])

fill("Standards (Including Governing Agency):", [
 ("t", (["Standard", "Body", "Applies to"],
        [["**ISO 7176-1**", "ISO", "Determination of static stability — the method "
                                   "behind performance target 1"],
         ["**ISO 7176-2**", "ISO", "Dynamic stability, where powered-chair variants are "
                                   "considered later"],
         ["**ISO 14971**", "ISO", "Risk management; hazard analysis and the risk file"],
         ["**IEC 62841-1**", "IEC", "Safety of motor-operated hand-held tools (the host "
                                    "tool)"],
         ["**IEC 61058-2-6**", "IEC", "Switches for such tools — constrains any "
                                      "lock-on or interlock provision"],
         ["**21 CFR 801 / 803**", "FDA", "Labelling and medical device reporting under "
                                         "general controls"],
         ["**16 CFR / CPSA**", "CPSC", "Applies instead if the consumer path is taken"]],
        [1.6, 0.8, 4.1])),
 ("n", "ISO 7176-1 specifies a test method and discloses tipping angles; it does not set "
       "a pass threshold. The project therefore sets its own, relative to the "
       "unmodified chair.")])

fill("Safety and Product Liability:", [
 "Most US states apply **strict liability** in tort to product sellers, so a plaintiff "
 "need not show negligence — only that the product was defective and the defect "
 "caused the injury. The three theories to design against are **design defect**, "
 "**manufacturing defect**, and **failure to warn**.",
 ("b", "**Foreseeable harm:** a rearward or lateral tip-over on a grade, with a powered "
       "tool running, affecting a user who may not be able to self-right or get clear."),
 ("b", "**Design-defect mitigations:** the outrigger, the wheel-lock interlock, the "
       "stability requirement written as a delta against the user's own chair, and ISO "
       "14971 risk management with the file opened in spring week 1."),
 ("b", "**Failure-to-warn mitigations:** stated slope limits, a warning against operating "
       "with the outrigger stowed, and the tool-head compatibility list."),
 ("b", "**Record keeping:** design history retained, and complaint files maintained even "
       "though the Class I classification is otherwise GMP-exempt — the complaint "
       "file is the mechanism that would surface a pattern of tip-overs early."),
 ("n", "Foreseeable misuse, including use on grades beyond the stated limit and use with "
       "an unlisted tool head, is to be addressed in the risk analysis rather than in "
       "the warnings alone.")])

fill("Intellectual Property:", [
 "A patent search found two mature clusters of art and nothing joining them. The project "
 "sits in the gap, but the gap is bounded by the mounting cluster.",
 ("t", (["Cluster", "Representative art", "Relevance"],
        [["Wheelchair mounting", "US 4913393; US 6390426; US 11865054",
          "**Freedom-to-operate risk.** Directly adjacent to subcomponent S1"],
         ["Wheelchair work support", "US 4871154", "Arm clamped to the chair carrying a "
                                                   "work holder"],
         ["Torque reaction", "US 4969625; US 10932552", "Industrial torque-reaction arms; "
                                                        "adjacent to S2 and S3"]],
        [1.5, 2.4, 2.6])),
 ("b", "**Action required:** a freedom-to-operate opinion on the clamp interface before "
       "any tooling is committed. This is on the critical path and is the project's "
       "top risk."),
 ("b", "**Potentially novel:** the coupling of outrigger deployment to boom deployment, "
       "so that adding the reaction load also widens the base resisting it. Nothing found "
       "in the search treats the stability consequence of a chair-mounted reaction load."),
 ("n", "As student work, no filing is contemplated; the search is recorded so that the "
       "novelty claim can be tested properly if the project is ever carried further.")])

# ==================================================== Manufacturing Specifications
fill("Manufacturing Requirements:", [
 ("b", "**Boom (S2):** CNC tube bending and cut-to-length from standard 6061-T6 stock; "
       "pressed bushings at the pivots. No castings, no welded pressure-bearing joints."),
 ("b", "**Clamp (S1):** 3-axis CNC machining from bar stock. The only part with tight "
       "tolerances, and the only part whose geometry depends on the chair fit survey."),
 ("b", "**Dock (S5):** injection moulded, single cavity at launch volume."),
 ("b", "**Assembly:** hand assembly with torque-controlled fasteners; no adhesives in "
       "the load path; design for disassembly so the clamp survives a change of chair."),
 ("b", "**Volume assumption:** a few hundred units per year [A], which rules out "
       "investment-heavy processes and favours machined and catalogue parts over "
       "tooled ones."),
 ("n", "Every process named is available in a university machine shop, which is a "
       "deliberate constraint: the spring prototype must be buildable by the project "
       "team.")])

fill("Suppliers:", [
 ("t", (["Item", "Source type", "Note"],
        [["6061-T6 tube and bar", "Metals distributor", "Commodity; multiple sources"],
         ["Gas spring (S3)", "Catalogue manufacturer", "Specified by force and stroke, "
                                                       "not bespoke"],
         ["Stainless fasteners, pins", "Fastener distributor", "Commodity"],
         ["Moulded dock (S5)", "Contract injection moulder", "Tooling is the only "
                                                             "non-recurring cost"],
         ["TPU over-mould (S4)", "Same moulder", "Two-shot or secondary operation"],
         ["Machining (S1)", "Job shop or in-house", "Prototype in-house; production "
                                                    "outsourced"]],
        [1.9, 1.9, 2.7])),
 ("n", "**No sole-source items by design.** Every purchased part is specified by "
       "function and dimension rather than by part number, so that a supplier change "
       "does not become a design change — which is also what keeps the gas spring a "
       "user-replaceable item at end of life.")])

doc.save(f"{D}/Module_14_Product_Design_Specification.docx")
print("PDS saved")
