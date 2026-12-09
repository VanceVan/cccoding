# -*- coding: utf-8 -*-
"""Assignment 13: Ethical and Regulatory Issues."""
import os
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt
from common import newdoc, mk

D = os.path.dirname(os.path.abspath(__file__))
doc = newdoc(margin=0.95, size=11.0)
doc.styles['Normal'].paragraph_format.space_after = Pt(6)
P, H, TABLE, FIG = mk(doc)
C = WD_ALIGN_PARAGRAPH.CENTER
EM = "—"


def ref(n, t):
    p = P("[" + str(n) + "] " + t, size=9.0, after=2, justify=False)
    p.paragraph_format.left_indent = Pt(24); p.paragraph_format.first_line_indent = Pt(-24)
    return p


t = doc.add_paragraph(); t.alignment = C
r = t.add_run("Assignment 13: Ethical and Regulatory Issues")
r.bold = True; r.font.size = Pt(14)
P("585.617 Rehabilitation Engineering  |  Vance Van Volkenburgh", size=10.5,
  align=C, after=12)

H("Part A — The Ethics of the Situation", 12, before=0)

P("Three different things are bundled into my boss's request, and separating them is the "
  "first useful move. The first is his original recommendation of battery A, made before "
  "the test data existed because a supplier was late and the design group needed an "
  "answer. That is an ordinary engineering judgement under schedule pressure, and it is "
  "defensible. The second is the question of whether the programme should continue with "
  "battery A now that a quantity has been purchased. That is a live business question "
  "with a legitimate answer, and I will come back to it. The third is the request to "
  "alter the recorded results of a test so that they agree with a decision already made. "
  "That one is categorically different from the other two, and it is the only part of "
  "the request I cannot accommodate.")

P("Bundling them makes refusal look like an attack: saying no to the third reads as "
  "calling his judgement incompetent and demanding the purchase be scrapped. Pulling "
  "them apart lets me give him most of what he needs without doing the one thing that "
  "is not available.")

P("**Why falsifying the record is not a judgement call.** The ASME Code of Ethics is "
  "brief and value-based rather than a list of prohibitions, but three of its canons "
  "speak directly here [1], [2]. Canon 7 requires that engineers issue statements only "
  "in an objective and truthful manner, and a test report is exactly such a statement. "
  "Canon 1 holds the safety, health and welfare of the public paramount, above the "
  "obligations of loyalty and efficiency that Canon 4 also imposes. Canon 4 is "
  "interesting in this case for its second half: it requires engineers to avoid "
  "conflicts of interest *or the appearance of them*. My boss is now in a position where "
  "one particular test outcome protects a recommendation he made and a purchase that "
  "followed from it. Dieter and Schmidt note that where a conflict cannot be avoided, "
  "the correct response is disclosure rather than concealment [1]. The request I have "
  "received is the opposite of disclosure.")

P("Dieter and Schmidt's legal and ethical domains put ordinary workplace misconduct in "
  "the quadrant of behaviour that is legal but unethical [1]. Falsifying this particular "
  "record does not stay in that quadrant. A battery for an implantable neurostimulator "
  "is a component of a Class III device, and the test record supporting its selection "
  "lives in the design history file required by the design control regulation at 21 CFR "
  "820.30 [6]. A change to a component as fundamental as the power source would itself "
  "be submitted as a supplement to an approved premarket application. What I am being "
  "asked to write is therefore not an internal memorandum; it is a document that a "
  "regulator may later read, and altering it is a regulatory matter rather than an "
  "office disagreement.")

P("The harm is also not abstract, which matters for the analysis below. In an "
  "implantable pulse generator, battery duration sets how often the patient returns to "
  "the operating room for a replacement. A battery that falls short of specification "
  "does not merely underperform; it converts into additional surgical procedures, each "
  "carrying its own infection and anaesthetic risk, in a population that did not "
  "consent to the shortfall.")

P("I will also name the pressure rather than pretend it is absent. The job is ideal, "
  "the tutelage is sympathetic, and my degree depends on the arrangement. Those facts "
  "are precisely the leverage that makes the request hard to refuse, and recognising "
  "them as leverage is part of the analysis. In Dieter and Schmidt's terms, going along "
  "is the egoistic choice [1] \u2014 and over any horizon longer than a year, the choice "
  "that ends the career it is meant to protect.")

P("**The sample size is the hinge, and it cuts against me as well as against my boss.** "
  "I know the sample size of my test was low. That has a consequence I should not skate "
  "past: it means I cannot honestly report that battery B is better. The defensible "
  "finding is narrower and less satisfying — the test was under-powered, battery A is "
  "not supported by it, battery B performed better in a sample too small to carry the "
  "conclusion, and the comparison is unresolved. My boss's proposed framing and my own "
  "first instinct are both overclaims, in opposite directions.")

P("This is the most useful fact in the whole situation, because it points at an action "
  "that is simultaneously honest and not humiliating for anyone. The record can state "
  "accurately that the first test was under-powered and that a properly powered test is "
  "being run. That is not fudging and it is not a compromise with fudging. It is simply "
  "what happened.")

H("Part A — How I Would Proceed", 12, before=11)

P("Dieter and Schmidt set out a staged procedure for resolving ethical conflicts, and "
  "its central instruction is that internal options are exhausted before external ones "
  "except where the public is in imminent danger [1]. Nothing here is imminent, so the "
  "internal route is the right one and the steps below follow that structure.")

P("**Prepare before saying anything.** I would write a contemporaneous record of the "
  "test: raw data, conditions, sample size, dates, and the exact wording of the request "
  "I received. I would read the company's internal appeals process and find out whether "
  "there is an ombudsman or ethics officer; in a device firm there is certainly a "
  "quality function, and a design-control problem has a defined route into it through "
  "the corrective action system. I would establish what protections exist in law and in "
  "the company's own non-retaliation policy. Finally, I would decide what outcome I "
  "want: a properly powered re-test and an accurate record, not my boss being "
  "disciplined.")

P("**Go to my boss first, informally, and lead with the sample size.** Bypassing an "
  "immediate supervisor is read as disloyalty and makes a good resolution less likely, "
  "even by the people above him [1]. The conversation I would have is not “I will not "
  "falsify this.” It is: the test as run cannot support either conclusion, so publishing "
  "it in your favour would expose you to being contradicted later by better data; let me "
  "run it properly. That gives him a route that protects him, and in my judgement most "
  "versions of this situation end here.")

P("**Escalate in writing if it does not.** If he still wants the data altered, I would "
  "send a short written memorandum stating the result, the power limitation, my "
  "recommendation, and the fact that I am documenting the exchange, and I would tell him "
  "I intend to raise it through the internal process. From there it goes to quality and "
  "regulatory affairs, who own the design history file and have independent standing to "
  "act. I would keep formal contact with the appeal as it moves and would notify the "
  "company before taking any step outside it.")

P("**Whistleblowing is not justified today, and it is worth saying why precisely.** "
  "DeGeorge's four conditions require serious harm, exhausted internal channels, "
  "documented evidence that would convince a reasonable impartial observer, and strong "
  "evidence that disclosure would prevent the harm [1], [3]. The first condition is "
  "arguable. The second plainly fails, since I have not yet spoken to my boss. The third "
  "is the decisive one: my evidence is an under-powered test, and it would not convince "
  "an impartial observer, because it should not. Going public on this data would be both "
  "professionally ruinous and substantively wrong. The condition that would change my "
  "answer is specific and worth fixing in advance: if a properly powered test confirms "
  "that battery A fails specification and the company ships it anyway, the first and "
  "third conditions are met and the calculation is different.")

H("Part A — Can Battery A Still Be Used?", 12, before=11)

P("Yes, potentially, and the distinction matters. Ethics requires that the decision be "
  "made on honest data and disclosed reasoning. It does not require a particular "
  "outcome, and it does not require the company to destroy inventory to demonstrate "
  "virtue. Several routes keep battery A in the programme without anyone falsifying "
  "anything. A properly powered re-test may show that A meets specification after all, "
  "which is a genuine possibility rather than a face-saving fiction, precisely because "
  "the first test was under-powered. A may meet specification across part of the "
  "indication space — at lower stimulation amplitudes or duty cycles — and could be "
  "used there with labelling and longevity claims written to match what it actually "
  "does. A may be usable in non-implanted units: bench systems or external trial "
  "stimulators. Failing all of that, the purchase can be returned, renegotiated, or "
  "written off.")

P("What is not available is using battery A because it was bought and making the record "
  "say it passed. The cost premise is also worth challenging: money already spent is "
  "spent whichever battery is chosen, so it is not properly an input to the technical "
  "decision. And the exposure to weigh is not a batch of cells; it is a field action on "
  "an implanted Class III device, a figure larger by a wide margin. The honest "
  "engineering case and the sound business case point the same way, and making that "
  "argument in the company's own terms is more persuasive than making it in mine.")

H("Part B — Regulatory Considerations for a Deep Brain Stimulation Device", 12, before=11)

P("A deep brain stimulation system is a **Class III** device: it is implanted in the "
  "brain, it is of substantial importance in preventing impairment of health and "
  "presents a potential unreasonable risk of illness or injury, and general and special "
  "controls are not sufficient to assure its safety and effectiveness, so it requires "
  "**premarket approval** rather than the 510(k) "
  "substantial-equivalence route available to Class II devices [5]. Medtronic's Activa "
  "system follows exactly that path: PMA **P960009**, originally approved in 1997 under "
  "product code MHY for unilateral thalamic stimulation of tremor, with the Parkinson's "
  "disease indication for bilateral stimulation of the globus pallidus internus or "
  "subthalamic nucleus added through panel-track supplement **S007** in 2002 under "
  "product code NHL, and the same application still being supplemented today for the "
  "Activa, Percept and SenSight systems [4]. The clinical data a PMA requires cannot be "
  "gathered without an **investigational device exemption**, since DBS is a "
  "significant-risk investigational device. Narrower indications may take the "
  "**humanitarian device exemption** route, which substitutes for the effectiveness "
  "demonstration a PMA demands when the eligible population is small enough: DBS for "
  "dystonia is approved under HDE **H020007** and for obsessive-compulsive disorder "
  "under HDE **H050003**, product code OLM [7], [8]. Verification activities supporting "
  "any of these submissions would include electrical safety and electromagnetic "
  "compatibility, biocompatibility of implanted materials, hermeticity, lead and "
  "connector fatigue, MR conditional labelling, software verification, and — directly "
  "relevant to Part A — pulse generator battery longevity and charge-depletion "
  "characterisation. All of it is produced under the design controls of 21 CFR 820.30 "
  "and retained in the design history file [6], and a change to the battery in an "
  "approved system would itself be filed as a PMA supplement. That is the sharpest "
  "argument against the request in Part A: the test record is not an internal document. "
  "It is evidence in a federal submission.")

H("References", 12, before=11)
ref(1, "G. E. Dieter and L. C. Schmidt, *Engineering Design*, 5th ed. New York, NY, USA: "
       "McGraw-Hill, 2013, ch. 18.")
ref(2, "ASME International, *Code of Ethics of Engineers*. New York, NY, USA: American "
       "Society of Mechanical Engineers.")
ref(3, "R. T. DeGeorge, “Ethical responsibilities of engineers in large organizations: "
       "The Pinto case,” *Business and Professional Ethics Journal*, vol. 1, pp. 1–14, "
       "1981.")
ref(4, "U.S. Food and Drug Administration, *PMA database: P960009, Activa Tremor Control "
       "System*, including supplement S007 (2002) and later supplements.")
ref(5, "*Federal Food, Drug, and Cosmetic Act*, section 201(h) and section 515, "
       "premarket approval of Class III devices.")
ref(6, "*Quality System Regulation — Design Controls*, 21 C.F.R. § 820.30.")
ref(7, "U.S. Food and Drug Administration, *Humanitarian Device Exemption H020007, "
       "Medtronic Activa Dystonia Therapy*.")
ref(8, "U.S. Food and Drug Administration, *Humanitarian Device Exemption H050003, "
       "Medtronic Reclaim DBS for OCD*, product code OLM.")

doc.save(f"{D}/Module_13_Assignment_Ethics_and_Regulatory.docx")
print("doc saved")
