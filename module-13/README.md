# Module 13 — Ethical and Regulatory Issues

EN.585.617.81.FA26 Rehabilitation Engineering

Source PDFs kept here because uploads are cleaned off disk between sessions.

## Two separate deliverables

### 1. Discussion — **done** (delivered in chat, not a file)
Post on the design project's regulatory paradigm + one ethical issue, and a
reply to a classmate. Delivered:
- **Initial post:** the yard tool interface is a medical device or not depending
  on **labelling**, not hardware. Consumer accessory → CPSC. Labelled for medical
  purposes to help a person perform a specific task → **21 CFR 890.5050**, daily
  activity assist device, **Class I**, 510(k)-exempt. The ethical issue is
  wording the label to stay out of the medical column while knowing the real
  buyers are disabled users, which strips them of complaint-file and MDR
  reporting.
- **Reply to Katelyn Blackwood** (adjustable knee ROM device): "non-powered" is
  what keeps it out of powered-exerciser territory (21 CFR 890.5380, code BXB,
  a 510(k) path); a clinician-set hard stop turns her safety concern into a
  verifiable design control.

### 2. Assignment — **not started**
**Not** about the design project. Adapted from Dieter & Schmidt Q18.11.

**Case:** nine months into a job under a famous DBS authority. Boss tentatively
recommended battery A before testing was done; a large quantity of A has already
been purchased. Your after-the-fact test shows **battery B** lasts longer and
meets spec. Boss asks you to **fudge the data**. You know your **sample size was
low**, so the result could be wrong.

| Part | Ask | Weight |
|---|---|---|
| A | Multi-paragraph essay, **2–3 pages**: ethics of the situation, how you would proceed, and whether battery A could still be used without compromising ethics given the cost already sunk | 30% ethics + 20% next steps |
| B | **One paragraph**: regulatory considerations for a DBS device — expected classification and approval process (submissions, verification studies) | 20% |
| — | Organization | 20% |
| — | Timeliness and length | 10% |

## Frameworks the readings supply (use these, they are the rubric)

**Dieter Table 18.2 — Procedure for Solving Ethical Conflicts.** This is the
"Recommendation for Next Steps" answer, verbatim structure:
- **I. Internal appeal.** (A) Prepare: record the event; read the company's
  appeals process; know the state/federal laws that protect you; identify
  alternatives; decide the outcome you want. (B) Immediate supervisor: informal
  discussion → formal written appeal → state you intend to use the internal
  appeals process. (C) Internal chain of command; keep formal contact; formally
  notify the company before going external.
- **II. External appeal.** Legal counsel → professional society → the client →
  the media.
- Dieter: *except under imminent danger to the public, exhaust internal options
  first*; going over your supervisor's head secretly reads as disloyalty and
  reduces the chance of a good outcome.

**ASME Code of Ethics — the canons that bite here:**
- **Canon 1** — hold paramount the safety, health and welfare of the public.
- **Canon 4** — faithful agent/trustee of the employer, *and* avoid conflicts of
  interest or their appearance (the boss has one: a sunk purchase he recommended).
- **Canon 7** — issue public statements only in an objective and truthful manner.

**DeGeorge's four conditions** for when whistleblowing is morally permissible:
(1) serious and considerable harm to the public; (2) concerns raised with
superiors and all internal channels exhausted; (3) documented evidence that
would convince a reasonable impartial observer; (4) strong evidence that going
public would actually prevent the harm.

**Other:** altruism vs egoism and the Golden Rule; the legal/ethical quadrants
(Fig. 18.1) — fudging data sits in *legal-but-unethical* at best and crosses into
fraud if it reaches a regulatory submission; professional values list (honesty,
loyalty, confidentiality, protecting public safety).

## Regulatory material for Part B
From the lecture deck: medical device definition (FD&C §201(h)); risk-based
classes I/II/III; submission types **IDE** (clinical study, usually to support a
PMA), **510(k)** (Class II, substantial equivalence to a predicate), **PMA**
(Class III, clinical data for safety and effectiveness), **De Novo**.

Verified in the FDA databases this session:
- DBS for **OCD** — product code **OLM**, submission type **HDE**
  (Humanitarian Device Exemption), Medtronic Reclaim, H050003.
- DBS for **dystonia** — HDE **H020007**, Medtronic Activa Dystonia Therapy,
  GPi or STN, drug-refractory primary dystonia, age 7+.
- HDE is a Class III pathway that substitutes for PMA for small populations.
- **Not yet verified:** that DBS for Parkinson's / essential tremor went by PMA.
  Check before asserting it.

## The angle worth taking in Part A
The sample size is the hinge. Because n was low, the honest finding is **not**
"B is better" — it is "the test is inconclusive and A is unsupported." So the
correct next step is not to declare B the winner; it is to report the result with
its uncertainty and re-test with adequate power. That reframes the final
question: **battery A can still be used ethically**, but only if a properly
powered test supports it and the decision is made and documented on honest data.
The sunk cost is a legitimate input to the *business* decision and never an input
to the *data*.

And the harm is not abstract: in an implantable pulse generator, battery life
sets how often a patient goes back to surgery, which is what makes DeGeorge
condition 1 arguable here.
