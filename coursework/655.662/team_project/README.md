# Team Gold — Final Project: Heart Failure Remote Monitoring System (HFRMS)

Ingested 2026-11-15 from the team's `General` share (34 files); re-ingested
2026-12-02 from `New_General` (76 files), plus the **team project assignment
sheet and course rubric**, received the same day.

> **This is a different system from PD-RPM.** The individual coursework is peritoneal
> dialysis remote monitoring. The team project is **chronic heart failure** remote
> monitoring. Method transfers; content does not. Never paste PD-RPM artifacts in.

## The team and the machinery

- **Members:** Vance Vanvolkenburgh, William Ryan, Elisa Penetar, Mai Dang, Yuhao Hu,
  Rebecca Napier, Caitlin Costello.
- **Meetings:** Sundays 1:00 pm Mountain, Teams. Work due **24 h before** (Sat 1:00 pm).
- **Format:** .docx, APA 7, naming `Plan ID - Name`, filed under *Individual Artifacts*.
- **Tools:** draw.io for diagrams, VoiceThread for the narrated deck.
- **Roles:** PM Will · Systems integration Rebecca/Mai · **Documentation integration
  Vance/Yuhao** · Presentation Caitlin/Elisa.
- **Milestones:** requirements freeze **Nov 8** · substantive work complete **Nov 29** ·
  submit **Dec 16**.
- **Final deliverables:** written report **PDF, 30 pages minimum**; narrated PowerPoint
  **.mp4, 20 slides minimum**; one Canvas submission naming the whole team.

## Vance's assignments

| ID | Item | Due | Status |
|---|---|---|---|
| 2.3.2 | Functional architecture 2 — F7 Validate Data decomposed to level 2 | Nov 15 | delivered; team added a Privacy & Security control in V2 (see C1) |
| **5.1.1** | **Full report draft (with Yuhao)** | **Dec 6** | **Part A drafted — see `5.1.1/`** |
| — | Documentation integration, all sprints (with Yuhao) | ongoing | Sprints 1–2 integrated; Sprints 3–4 are Yuhao's |

### The integration split, agreed with Yuhao

Vance owns plan items **1.1–1.7 and 2.1–2.3.2** (Sprints 1 and 2); Yuhao owns
**3.1.1–3.2.2 and 4.1–4.8** (Sprints 3 and 4). The report is restructured around
**Montoya's 13-stage lifecycle**, not sprint order, so the two do not line up exactly.
The project plan's per-item **"Document integration"** column is the checklist for this
role; every box was unchecked at the start of this work.

| Band | Lifecycle stages | Report sections | Owner |
|---|---|---|---|
| I. Framing | (1) intro · (2) systems and management | 1–2 | Vance |
| II. Concept development | (3) needs and requirements | 3–4 | Vance |
| | (4) functional construction | 5 | Vance |
| | (5) architecture tools and risk | 6–8 | Yuhao (**but item 1.7 is Vance's** — seam) |
| III. Engineering development | (6) advanced dev · (7) interfaces, design, software | 9 | **no owner, no draft** |
| | (8) integration, test, evaluation | 10–12 | Yuhao |
| IV. Post-development | (9) transition · (10) production | 13 | Yuhao (production rollout **not drafted**) |
| | (11) operations, ILS, maintenance | 14–15 | Yuhao (support plan **not drafted**) |
| V. Systems coda | (12) security and closure · (13) frontiers | 16 | Yuhao |

### `5.1.1/` — the Part A build

- `partA_content.js` — all report content for Sections 1–5 plus the skeleton for 6–16.
- `build_partA.js` — renders it to `HFRMS_Final_Report_PartA_Sprints1-2_v1.docx`
  (26 pages, Letter, Calibri, live TOC field, page numbers, Figures 1–8, Tables 1–13).
- `register_content.js` / `build_register.js` — the companion
  `HFRMS_Integration_Defect_Register_v1.docx` (4 pages). **Not part of the submission.**
- `figures/` — the eight figures, extracted from the team's .docx files and .drawio exports.

**Source fidelity rule used for this build:** no requirement text, traceability
mapping, KPP, scope statement or figure was corrected. Every defect is logged in the
register and held for its owner. The one editorial judgement made was to describe the
level 2 control allocation as the current V2 figure draws it, so the report is not
self-contradictory on the page; C1 in the register records that this contradicts level 1.

## The system as the team has defined it

Home-based multisensor monitoring plus a centralized clinical platform. Collects
**weight, blood pressure, heart rate, SpO2 and patient-reported symptoms**, transmits
securely, validates, stores, trends, and surfaces findings to a care team. **Clinicians
retain all diagnostic and prescribing authority** — stated explicitly in the CONOPS.

- **Target:** adults with chronic HF in outpatient care, home setting.
- **Out of scope:** new PA-pressure sensors (settled at the Nov 1 meeting), autonomous
  diagnosis or prescribing, emergency/inpatient operations, unrelated conditions.
- **Boundary:** inside — provided devices, adapters and home gateway, monitoring
  platform, storage and analytics, alert rules, clinician dashboard, reports and audit.
  Outside — patients and caregivers, clinical staff, EHR, public cellular/internet,
  vendors, hospital operations, regulators and payers.
- **WBS level 1:** 1.1 Physiological Monitoring · 1.2 Patient Interface ·
  1.3 Communications · 1.4 Data Management · 1.5 Clinical Monitoring ·
  1.6 Integration and Security.

### Level 1 functional architecture (Will, 2.3.1 — complete)

Thirteen functions, drawn in draw.io with an ICOM frame:

| | Function | | Function |
|---|---|---|---|
| F1 | Activate Sensors | F8 | Store Data |
| F2 | Verify Sensor Comms | F9 | Generate Patient Identifier |
| F3 | Record Clinical Data | F10 | Apply Review Criteria |
| F4 | Record Manual Symptoms | F11 | Display Clinical Data |
| F5 | Compile Patient Data | F12 | Receive Clinical Input |
| F6 | Display Patient Data | F13 | Display System Data |
| F7 | Validate Data | | |

- **Controls (top):** Privacy & Security Regulations · Infrastructure Regulations ·
  Clinical Governance. **(bottom):** Geography · System Configuration.
- **External inputs:** Patient Interaction, Physiologic Data, Patient-reported Data.
  **Outputs:** Clinical Team Interactions, Clinical Status, System Status, Analytics
  Data, Patient Notifications.
- Arrows carry noun labels (Encoded Sensor Data, Validated Patient Data, Criteria Match
  Data, and so on). An N-squared matrix and an RTM accompany it.
- Allocation rules for the controls are stated explicitly — geography on the
  transmitting side of physically separated interfaces, infrastructure regulations on
  regulated network interfaces, privacy/security on external I/O and storage, clinical
  governance on human-in-the-loop functions, system configuration on functions set by
  non-clinical staff. **Reuse these rules verbatim in the level 2 decomposition.**

### Operational needs, requirements and KPPs (Rebecca, 1.4–1.6 — complete)

- **ON1–ON10**: manageable home monitoring · longitudinal visibility · identification of
  deterioration · patient friction and adherence · notification and escalation · data
  accuracy and integrity · secure information management · monitoring status and
  completeness · continuity during comms disruption · EHR integration and longitudinal
  analysis.
- **OR1–OR24** (note: the plan asked for 20).
- **KPP1** clinical data availability 95/99% · **KPP2** alert timeliness 5 min for
  95/99% · **KPP3** data accuracy and integrity 99/99.9% · **KPP4** connectivity and
  data recovery 99/99.9% within 1 h, 7 days local buffering · **KPP5** EHR integration
  95/99%.

### Other artifacts in hand

- Three operational scenarios (routine monitoring · deterioration and escalation ·
  connectivity interruption and recovery).
- Physical architecture level 1 (Caitlin, 3.1.1): BP monitor, weight scale, pulse
  oximeter, home gateway, HFRMS platform, clinical dashboard, EHR, plus provider,
  patient and analyst actors.
- Cellular gateway trade study in progress (Will, 3.2.1), framed on the JHU 12 steps,
  mapped to OR1–OR4, OR5, OR7, OR8, OR16, OR17, OR19–OR21.
- Prior individual work from Rebecca Napier and Will Ryan (M3A1–M5A2) as style examples.
- Presentation .pptx exists but is effectively empty.

## The assignment sheet and rubric (received 2026-12-02)

Written report **200 pts, min 30 pages, PDF**; presentation **100 pts, min 20 slides,
narrated .mp4**. Eight deliverable elements: clinical challenge · 3 use cases, 10 needs,
20 requirements, all KPPs · system concept · architectures (1 operational, 2 functional,
2 physical) **with interfaces and information support** · 2 trade studies framed,
developed and conducted · integration and testing approach · risks for design,
integration, testing and operations with mitigation plans · system impacts and summary.

**The band criteria are where the points actually move:**

- 151–180 *Good*: "clear application of Kossiakoff's process with **some integration of
  Senge's principles**."
- 181–190 *Excellent*: "**explicit application of both Kossiakoff and Senge** concepts."
- 191–200 *Outstanding*: "needs, requirements, and KPPs are **fully aligned and
  traceable**" · "architectures are detailed, professional, and **interconnected**" ·
  "**seamlessly integrates Senge's Chapter 17 'Futures' perspective** with Kossiakoff's
  lifecycle framework."

> **Senge was cited in exactly one of the team's twenty artifacts** (4.7) and ch. 17 in
> none. Kossiakoff is in seven. That gap alone caps the report near the Fair band, and it
> is the single highest-value fix on the list. Part A §2.8 now carries Senge ch. 10–11;
> §16 must carry ch. 17.

Presentation rubric adds two requirements the report does not: **every member presents a
section**, and the top bands penalize cut-and-paste from the report.

## Defects and open questions found on ingest

Superseded by `5.1.1/HFRMS_Integration_Defect_Register_v1.docx`, which verifies each one
against the source and adds the level 1 RTM findings. Ordered by how much they could cost.

1. **KPP3 traceability is wrong.** KPP3 (Data Accuracy and Integrity) traces to
   "OR13–OR15", which are review criteria, notification and disposition — the same ORs
   KPP2 traces to. Accuracy and integrity should trace to **OR6, OR7, OR9**.
2. **The trade study mis-states KPP4.** `3.2.1` lists "KPP4 – 99% of patients complete a
   symptom report in 2 minutes or less". KPP4 is **connectivity and data recovery**.
   The symptom-report figure belongs to OR5.
3. **Target population is still undecided** after the Nov 8 requirements freeze. The
   combined concept still says "Decide on whether the initial design should include all
   eligible patients or focus on a higher-risk subgroup." Frozen requirements over an
   open population is a contradiction a grader can see.
4. **RTM is missing F13 — confirmed.** The header runs F1–F12 (cells D5:O5) while the
   functional diagram and N-squared matrix both carry 13 functions, so F13 Display System
   Data traces to no requirement. Five more level 1 allocations are wrong; see register
   B2–B7.
5. **Requirement count.** Plan item 1.5 says 20 operational requirements; the document
   delivers 24. Fine in substance, but the plan and the report should agree.
6. **Typos that change meaning in OR21:** "transmit *buffere* observations" and "flag
   *uncovered* gaps" — ON9 and scenario 3 both say **unrecovered**. Also OR24
   "within 24 hours *ofacceptance*".
7. **No heart-rate device in the physical architecture.** OR3 requires HR measurements;
   the level 1 physical diagram shows BP monitor, scale and oximeter only. HR presumably
   derives from one of those, but it should be stated.
8. **Two different WBSes in one document — corrected finding.** The decomposition figure
   *does* carry programmatic branches (Test and Integration, Risk Management), seven in
   all. The document's text and the level 1 banner carry six, ending in "1.6 Integration
   and Security", which the decomposition figure does not contain. The two disagree.
9. ~~**Trade study 2 is still unchosen.**~~ Resolved: `3.2.2 Combined Home Data
   Collection Device Trade Study` is delivered.

## Carry-forward from Vance's individual coursework

Method only, never content.

| Individual work | Reusable method for the team |
|---|---|
| M4A1 | the instructor's functional-diagram conventions and N-squared usage |
| M8A1 | bottom-up staged integration with entry/exit gates, feeds item 4.1 |
| M8A2 | V-model, verification vs validation, two scenarios, feeds item 4.2 |
| M5A2 | IF-THEN risk statements, 5x5 cube, burn-down, feeds items 4.3–4.6 |
| M9A1 / M9A2 | production transition and concurrent engineering, feeds item 4.7 |
