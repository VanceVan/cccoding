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
EM = "—"

# (number, title, seconds, [ (paragraph, cuttable), ... ])
S = [
(1, "Title", 20, [
 ("Good afternoon. My project is a yard tool interface for manual wheelchair users "
  "doing their own residential yard work. The short version of the argument I am going "
  "to make is this: the hard problem here is not reaching the work. It is what the tool "
  "does to the chair while you are working.", False)]),

(2, "Agenda", 15, [
 ("Seven stops. I will spend the most time on concept screening, because that is where "
  "the two methods disagree with each other, and the disagreement is the interesting "
  "part.", False)]),

(3, "The problem is the reaction, not the reach", 60, [
 ("Here is the problem in one picture. A manual chair user, on unimproved ground, "
  "operating a handheld powered tool. Three constraints, and the thing that makes this "
  "a design problem rather than a shopping problem is that they are coupled.", False),
 ("One. The tool's reaction force has to go somewhere, and it goes into the chair, "
  "which tips about the casters. Two. The working envelope runs from ground level up to "
  "hedge height, and it has to be covered from a seat that does not move. Three. The "
  "hands are occupied, so the user cannot propel and work at the same time.", False),
 ("Solve any one of these in isolation and you make another one worse. Lengthen the "
  "handle to cover the envelope and you lengthen the lever that tips the chair. That "
  "coupling is why every concept I will show you is about the load path, and not one of "
  "them is about reach.", False)]),

(4, "Who it is for", 45, [
 ("I scoped to manual chair users with full upper-limb function, doing independent "
  "residential yard maintenance on real ground: slopes, soft soil, roots.", False),
 ("The special consideration that matters most is the second one on this list. In a "
  "manual chair, the arms are the drivetrain. They are not just the end effector. "
  "Anything I ask the arms to carry, I take directly out of the user's mobility, and "
  "that is a trade no manual chair user should have to make.", False),
 ("The task analysis underneath flags three difficult steps: propelling over turf, "
  "deploying the tool, and holding it against the reaction. Powered chair users change "
  "this calculus, since a joystick leaves a hand free. That is a stated boundary here, "
  "not an oversight.", True)]),

(5, "Needs assessment", 65, [
 ("The needs, sorted into the three Kano bands. The must-be band is where this project "
  "actually lives. Not reducing the chair's tipping angle, and reaching a safe state "
  "when the hand leaves the tool. Nobody will thank me for either one, and I fail "
  "instantly without them.", False),
 ("Two things moved when I interviewed a care provider at Kennedy Krieger. Durability "
  "was ranked essential; I had it mid-tier, and I was wrong. And cost was ranked "
  "lowest, which genuinely surprised me. Hold onto that one. It decides the whole "
  "screening result ten slides from now.", False)]),

(6, "State of the art", 55, [
 ("The accessible gardening literature is consistent, and it is all about modifying the "
  "environment rather than the tool. Raise the bed to two and a half or three feet, "
  "keep the reach under eighteen inches, lengthen the handle.", False),
 ("That is a real body of practice and I am not dismissing it. It is also my benchmark, "
  "because my datum in the screening is exactly this: long-reach manual tools used from "
  "the chair, about two hundred dollars for a set.", True),
 ("What is missing is any treatment of a powered tool. The moment a motor is involved "
  "you get a reaction force, and the literature simply stops. That is the gap this "
  "project is aimed at.", False)]),

(7, "Patent landscape", 55, [
 ("Both halves of my problem are well covered. Separately.", False),
 ("There is extensive art on clamping things to wheelchairs, from the late eighties to "
  "patents granted in the last couple of years, and equally extensive industrial art on "
  "torque-reaction arms.", False),
 ("What I could not find is anything joining them, and in particular nothing that "
  "treats what the combination does to the chair's stability. That is the white space. "
  "It also matters for my screening, and I will come back to it, because the fact that "
  "mounting is mature, well-trodden art changes what kind of problem a mounting "
  "weakness is.", False)]),

(8, "PDS highlights", 65, [
 ("Four entries from the PDS worth calling out, because they are unusual.", False),
 ("First, I could not write an absolute stability number. ISO 7176-1 is a test method "
  "and it does not set a pass mark. So the requirement is self-referential: measure the "
  "tipping angle of the user's bare chair, then measure it with my device deployed, and "
  "the second number may not be worse than the first. Tipping angle is the arctangent "
  "of the rearward contact offset over the centre-of-mass height, so moving that "
  "contact backwards grows the angle. That is what the outrigger is for.", False),
 ("Second, whether this is even a medical device depends on how I label it, not on what "
  "it is. Sold as a consumer accessory it sits with the Consumer Product Safety "
  "Commission. Labelled for medical purposes to help a person perform a specific task, "
  "it becomes a daily activity assist device under 21 CFR 890.5050, Class One, exempt "
  "from premarket notification.", True),
 ("Third and fourth come straight from the user. Transition time under two seconds, and "
  "it has to fit and come off without a transfer. If it takes a transfer, it will not "
  "be used.", False)]),

(9, "Propel or operate, never both", 70, [
 ("I was asked whether the user should be able to move the chair while the tool is "
  "running, and I want to be precise about the answer, because the easy answer is the "
  "wrong one.", False),
 ("The physics mostly settles it. A manual chair user propels with both hands, and a "
  "handheld tool occupies one or two, so simultaneous operation is not really available "
  "anyway. Add a slope, add a caster dropping into a hole, and you have the tip-over "
  "case with a live blade in it.", False),
 ("But if I stop at no, for safety, I have designed something that ends up in a garage. "
  "If every few feet of lawn edge costs a stop, stow, propel, redeploy cycle, then a "
  "forty minute job becomes unusable, and that is textbook device abandonment.", False),
 ("So the design target is not the prohibition. It is the transition cost. Interlock "
  "the tool to the wheel locks, so there is no state in which the chair can move with a "
  "live tool. Then spend the engineering on making the cycle one-handed and under two "
  "seconds. That applies to all three concepts, which is why it sits in the PDS rather "
  "than in the screening.", True)]),

(10, "Concept generation", 40, [
 ("Functional decomposition first. Three functions: react the tool load, position the "
  "tool in the envelope, transition between working and propelling.", False),
 ("Those gave three directions, and the directions are mutually exclusive in a useful "
  "way, because they are three answers to one question: where does the load go? Carry "
  "it on the chair, route it to the ground, or reduce it at source. SCAMPER against "
  "each direction produced the concepts. Everything downstream is a consequence of that "
  "one choice.", True)]),

(11, "Concept 1", 50, [
 ("Concept One. A parallelogram boom clamped at the axle plate, counterbalanced by a "
  "gas spring, so the tool floats at working height and the arms only steer it. Bent "
  "6061-T6 tube, a machined clamp, an off-the-shelf gas spring.", False),
 ("The important move is the outrigger. It deploys with the boom, so the thing that "
  "adds the reaction load also widens the base that resists it. This is the only "
  "concept of the three that leaves the chair more stable than it found it.", False)]),

(12, "Concept 2", 45, [
 ("Concept Two. A telescoping pole with a wide foot and a ball joint on top. Weight and "
  "reaction go straight to the ground and the chair is untouched, which means it fits "
  "every chair ever made and costs the least of the three to build.", False),
 ("Its weakness is in its name. It is ground-bearing, and my service environment is "
  "unimproved ground. A foot on soft soil or on a slope is the entire load path.", False)]),

(13, "Concept 3", 50, [
 ("Concept Three. A gimbal on a moulded chest plate strapped to the backrest posts, "
  "borrowed from camera stabiliser vests. Lightest, cheapest, fits any chair, and "
  "leaves reach unobstructed.", False),
 ("It also applies sustained load over the trunk and over bony prominences, in a "
  "population with variable trunk control and variable sensation. I wrote a research "
  "paper on pressure injuries earlier in this course and this is precisely the "
  "mechanism. That is why it scores one out of five on trunk loading, and that single "
  "score is why the concept loses.", True)]),

(14, "Screening", 80, [
 ("One rating set. Ten criteria, scored one to five against the datum of long-reach "
  "manual tools. The Pugh signs are derived from those same ratings, so the chart and "
  "the matrix cannot contradict each other by accident.", False),
 ("Left panel, the raw Pugh chart. Concept One scores minus one. The chart rejects what "
  "turns out to be my winner. It loses on five criteria, and Pugh counts criteria "
  "without weighing them, so losing on cost counts exactly as much as winning on "
  "stability.", False),
 ("Middle panel, weighted on the interview's priorities. Concept One and Concept Two "
  "tie, at four point oh five. The weighting closes the gap but it will not break the "
  "tie. A tie is not a decision, so I had to ask a better question, and that is the "
  "next slide.", False)]),

(15, "Why Concept 1", 75, [
 ("The question I asked was: which concept's weaknesses can engineering actually "
  "retire?", False),
 ("Concept One loses on three things. Fitting the user's own chair, stowed size, and "
  "cost. Go back to the patent search: wheelchair mounting is mature, heavily "
  "documented art. That makes it a schedule and money problem, and those are the kind "
  "engineering retires.", False),
 ("Concept Two loses on one thing, but its whole load path terminates in a foot on "
  "soft, sloping, unimproved ground. No amount of design retires that, because it is "
  "not a flaw in the concept. It is the concept.", False),
 ("Strip the three retireable criteria and renormalise and Concept One wins, four point "
  "five oh against three point nine four. That is the selection.", False),
 ("I want to flag how much work the clinical interview is doing here. Had cost carried "
  "the weight a consumer product would normally give it, Concept Two wins outright. One "
  "care provider ranking cost lowest is the single input that changed my answer, and I "
  "will come back to that in the risks.", False)]),

(16, "Spring plan", 55, [
 ("Fifteen weeks, with about six of them on the bench, which lines up with what the "
  "course expects of the second semester.", False),
 ("The thing worth noticing is where the critical path runs. B and D are the "
  "chair-geometry fit survey and the clamp interface design. The critical path runs "
  "straight through the exact weakness the screening identified. I did not arrange "
  "that; it fell out of the dependencies, and I take it as a sign the schedule is "
  "pointed at the right risk.", False),
 ("Float is thin almost everywhere. The one exception is the stability test plan, with "
  "seven weeks of float, and that is where I would borrow resource from if I had to.",
  True)]),

(17, "Risks and what would change my mind", 45, [
 ("Three honest caveats to close on.", False),
 ("The clamp interface is the top risk, and the schedule already puts it first and on "
  "the critical path. The stability gain is modelled and not yet measured; week ten is "
  "when that becomes either a fact or a problem.", False),
 ("And my clinical input came from one care provider on a paediatric neurobehavioural "
  "unit, which is not this population. Durability and safe unsupervised use transfer. "
  "But since reversing one weighting flips my answer, needs ranked by adult wheelchair "
  "users doing yard work is the first thing I would go and get.", True),
 ("Thank you. I am happy to take questions.", False)]),
]

t = doc.add_paragraph(); t.alignment = C
r = t.add_run("Preliminary Design Review " + EM + " Spoken Script")
r.bold = True; r.font.size = Pt(15)
P("Reaction-Managed Yard Tool Interface  |  Vance Van Volkenburgh", size=10.5,
  align=C, after=3)
def secs(paras):
    w = sum(len(p.split()) for p, _ in paras)
    return int(round(w / 125 * 60 / 5.0) * 5)


S = [(n, t, secs(ps), ps) for n, t, _, ps in S]
tot = sum(x[2] for x in S)
cut = sum(sum(sec for para, c in x[3] for sec in [0]) for x in S)
cutsec = sum(round(x[2] * sum(1 for p, c in x[3] if c) / max(len(x[3]), 1))
             for x in S)
P(f"Target {tot // 60}:{tot % 60:02d} at a measured pace. Paragraphs marked "
  f"[CUT] come out for the 12-minute version in the Design Project Description.",
  size=10, align=C, after=12, justify=False)

for n, title, sec, paras in S:
    h = H(f"Slide {n} " + EM + f"  {title}", 12, before=12)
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
