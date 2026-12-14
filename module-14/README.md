# Module 14 — Preliminary Design Review + Product Design Specification

EN.585.617.81.FA26 Rehabilitation Engineering — **Final Rehabilitation Design
Project Packet**, Semester I.

**Project:** yard tool interface for manual wheelchair users doing independent
residential yard maintenance on unimproved ground (scoped in Module 5).

## Source documents (kept here because uploads get cleaned off disk)
- `Design_Project_Description.pdf` — the full project description and both rubrics.
- `Product_Design_Specification_Template.docx` — the required PDS template.

## Two deliverables

### 1. Product Design Specification (PDF, on the supplied template)
Content 80%, graded on the share of sections "addressed thoughtfully, with
details from previous Module assignments included where applicable." Reference:
Dieter & Schmidt ch. 3.7 (5th ed.) / 5.8 (6th ed.) for depth.

### 2. Preliminary Design Review — **live, Module 14**
- **12 minutes max, + 3 minutes Q&A.** Presented to the class.
- Time slot **sign-up on the Microsoft Teams channel**. Not in person; not a
  recorded upload. Must attend ≥2 other presentations and ask questions.
- Delivery is 20% of the grade and the *Poor* descriptor is literally "slides
  are overwhelmingly text based" — matching the instructor's feedback on the
  Module 10 visit deck. *Exceptional* = "visuals or advanced formatting are
  heavily leveraged throughout to convey complex topics intuitively."
- **Ambiguity to resolve on the Teams channel:** the delivery rubric is written
  in recorded-presentation language ("voice-over appeared rehearsed",
  "submitted in correct format, on time") while the body text describes a live
  slotted session. Possibly boilerplate from the Module 10 assignment.

Required PDR content: product name + agenda; problem formulation with an
explicit needs statement; Kano diagram driven by the clinical interview;
state-of-the-art (patent search, existing devices, benchmarking); PDS overview
(highlights only); concept generation with a concept flow diagram and **≥3
alternatives with visual representations**; Pugh screening **including clinical
feedback**; and a spring Gantt chart with the **critical path** identified.

## PDS template — 7 sections, 27 fields
Product Identification · Key Project Deadlines · Physical Description ·
Financial Requirements · Market Identification · Life Cycle Targets · Social,
Political and Legal Requirements · Manufacturing Specifications.

The template is bare — headings only, no prompts and no tables. Where a field is
thin, Dieter's canonical PDS element list is the place to go for what belongs
under it.

**Framing that unlocks most of it:** a PDS is written *before* detailed design
and constrains it, so "Material", "Weight" and "Dimensions" are **targets and
constraints**, not descriptions of a chosen concept. Written that way, most of
the template can be filled before the concepts exist.

## What feeds the PDS from work already done
| Source | Feeds |
|---|---|
| Module 5 topic + PDP plan | application space, service environment, the 2–3 innovation parameters |
| Module 9/10 Kennedy Krieger visit + Daniel Dobin interview | needs and their priority, required training, clinical input for the Pugh matrix |
| Module 10 `fig1_project` | the three coupled constraints: reaction force and tipping, working envelope, hands occupied |
| Module 10 `fig2_task_analysis` | basic functions, the difficult steps |
| Module 10 `fig3_needs_priority` | the Kano bands |
| Module 10 `fig4_directions` | starting point for the three required concepts |
| Module 11 CPM | the spring Gantt chart and its critical path |
| Module 12 Pugh + weighted matrix | concept screening method |
| Module 13 regulatory post | 21 CFR 890.5050 (daily activity assist device, Class I), the CPSC-vs-medical labeling question, ISO 7176-1/-2, IEC 62841 for the tool |

## Open items, hardest first
1. **Concept generation for this project.** Three alternatives with visuals.
   Everything downstream — Pugh matrix, physical description, manufacturing,
   suppliers — waits on this.
2. **Patent search + benchmarking.** Needed for state-of-the-art, competing
   products, pricing, and every numeric performance target.
3. **Kano diagram for this project.** Module 6's Kano was pressure injuries, a
   different topic.
4. **Mobility-while-operating decision.** Instructor flagged it as a
   functionality/safety tradeoff to resolve. Working position: no simultaneous
   propulsion and tool operation; interlock the tool to the wheel locks and
   spend the engineering on making the transition one-handed and under ~2 s.
5. **PDS fields needing numbers:** key performance targets, dimensions, weight,
   pricing, useful life, reliability, maintenance.


---

# PDR deliverables (built)

## Files
| File | Built by | What it is |
|---|---|---|
| `Vvanvolkenburgh_Preliminary_Design_Review.pptx` / `.pdf` | `deck.py` | 17 slides, speaker notes on every slide, a figure on 15 of 17 |
| `Module_14_PDR_Script.docx` / `.pdf` | `script.py` | Spoken script, **15:11** at 125 wpm; drop the 7 paragraphs marked `[CUT]` for **11:53** |
| `pugh.py` | — | Criteria, weights, ratings, both screenings. Pugh signs are *derived* from the same 1–5 ratings as the matrix |
| `plan.py` | — | Spring schedule, forward/backward pass, critical path |
| `figs.py` | — | All 13 figures, plain line art |

## Product
**Reaction-Managed Yard Tool Interface.** Needs statement: a manual wheelchair
user needs to operate a handheld powered yard tool on unimproved ground without
losing chair stability or the use of both hands.

## The result
- **Pugh (unweighted, datum = long-reach manual tools): C2 +2, C3 +1, C1 −1.**
  The raw chart *rejects* the eventual winner.
- **Weighted on the interview's priorities: C1 and C2 tie at 4.06**, datum 3.80,
  C3 3.38.
- **Tie broken by asking which weaknesses are retireable.** C1 loses on
  mounting, stowage and cost — and the patent search shows wheelchair mounting
  is mature art (US 4913393, 6390426, 11865054). C2 loses on a foot on soft,
  sloping ground, which *is* its load path. Strip the three retireable criteria:
  **C1 4.50, C2 3.94.**
- **Concept 1 selected.** Chair-mounted counterbalanced boom with a deployable
  outrigger — the only concept that leaves the chair more stable than it found it.

## Why it hangs together
- The spring **critical path runs A→B→D→F→G→I→J→L→M**, and B and D are the
  chair-geometry fit survey and the clamp interface design — i.e. straight
  through the weakness the screening identified. That fell out of the
  dependencies; it was not arranged.
- The **instructor's mobility question is answered as a requirement, not a
  concept differentiator**: tool interlocked to the wheel locks, no state allows
  propelling with a live tool, and the engineering target is the transition cost
  (one-handed, under 2 s) rather than the prohibition.
- **Cost ranked lowest in the care-provider interview is the pivotal input.**
  Weight cost the way a consumer product would and Concept 2 wins instead. The
  deck says so out loud rather than hiding it.

## Research actually done (not asserted from memory)
- **Patents verified by number:** US 4871154, 4913393, 4969625, 6390426,
  10932552, 11865054. The finding is that both clusters are mature and nothing
  joins them.
- **Benchmarks:** raised beds 2.5–3 ft, 18 in max reach to centre, ADA-derived
  48 × 32 in footprints, Easi-Grip long-reach set ≈ $200.
- **ISO 7176-1 is a test method with no pass threshold.** That is why the PDS
  requirement is self-referential (θ deployed ≥ θ bare) rather than a number.

## Known soft spots
- The care-provider interview content from Module 10 was **assumed**, not
  transcribed, and the contact worked on a paediatric neurobehavioural unit —
  not this user population. Slide 17 and the script say so explicitly. Correct
  the interview themes and the weights may move; the deck is built so that only
  `pugh.py` needs editing.
- The stability gain is **modelled, not measured**. Week 10 of the spring plan.
- Concept 2 was rated with a one-orientation foot; a tripod
  variant would score differently on P1.

## Build
```
python3.13 pugh.py    # weights, both Pugh rounds, weighted totals
python3.13 plan.py    # schedule, float, critical path
python3.13 figs.py    # 13 figures
python3.13 deck.py    # the 17-slide deck
python3.13 script.py  # the spoken script
soffice --headless --convert-to pdf Vvanvolkenburgh_Preliminary_Design_Review.pptx
```

## Product Design Specification — built
`Module_14_Product_Design_Specification.docx` / `.pdf` — 10 pages, built by
`pds.py`, which **fills the supplied template in place** rather than recreating
it, so the JHU styling, headings and footer are the course's own. All **27
fields** populated; 8 tables.

Conventions used:
- Numeric targets the author set as design assumptions are marked **[A]**.
  Everything unmarked is sourced or derived from an earlier module.
- The market size is given as a **funnel** with the sourced rows separated from
  the assumed ones, so a reader can substitute better numbers without
  re-deriving the result.
- The stability requirement is written as a **delta** (deployed ≥ bare
  chair) because ISO 7176-1 supplies a test method and no pass threshold.

Material pulled forward from earlier modules: functional decomposition
(basic functions), the CPM schedule (deadlines and critical path), the Pugh
screening (why the ground-bearing load path was rejected, cited in the service
environment), the patent clusters (intellectual property and the FTO action),
the Module 13 regulatory work (CPSC vs 21 CFR 890.5050, with the Class I
medical path chosen and the reason stated), and Dieter ch. 18 strict liability
for the product-liability field.
