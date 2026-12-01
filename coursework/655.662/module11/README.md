# Module 11 — System Operational Support with ILS and Maintenance

Roadmap position: **(11)** of 13, the last box in the **Post Development** band, after
(10) System Production and before the Systems Coda, (12) Security and Closure and
(13) System Frontiers and Thinking.

> This module focuses on the **clinical-administrative operational** aspects of the
> lifecycle: transition from production to **integrated logistics support (ILS)**, with
> planning, processes, infrastructure and documentation. **In-service testing and
> maintenance** are addressed with the goal of validating that clinical and
> administrative needs are met and collecting information for future upgrades. There is a
> focused discussion on **failure analysis (FMECA)**, and finally reflective systems
> thinking.

## Objectives

1. Delineate the **importance of operations and maintenance** in the lifecycle.
2. **Differentiate operations from maintenance**.
3. Describe the **FMECA process and fishbone diagram**.
4. Describe **installation concepts** for an operational system.
5. Enumerate what it means to be a **systems citizen**.
6. Define awareness level concepts for **transition** (INCOSE).
7. Define awareness level concepts for **operations and support** (INCOSE).
8. Define how systems engineering is applied (INCOSE).
9. Identify aspects of systems engineering in practice (INCOSE).

> The deck's own objective list has a numbering slip — 11.8 appears twice, once for
> transition (a duplicate of 11.6) and once for "how SE is applied". The Canvas list is
> the clean one.

## Readings

- Senge, **ch. 16** — the Systems Citizen chapter.
- Flanigan, Seymour, Biemer & Kossiakoff, **ch. 19**.
- INCOSE SEH 5th ed., **§2.3.5.10** (Transition), **§2.3.5.12** (Operation),
  **§2.3.5.13** (Maintenance), plus word searches on transition, operation, maintenance.

## To-Do

1. Review the instructional materials and readings.
2. **Continue** working on the Team Assignment.
3. Complete the **three written assignments** (due Day 7).
4. Complete and submit **INCOSE quiz #10**.
5. Attend and participate in the synchronous session.

> Quiz numbering: #1 M1 · #2 M2 · #3 M3 · #4 M5 · #5 M6 · #6 M7 · #7 M8 · #8 M9 ·
> #9 M10 · **#10 M11**.

## Deck content map (IHSE_INCOSE_M11, 34 slides)

### The two JHU O&M lists (slides 7–8)

| Slide 7 — the lifecycle span | Slide 8 — the operational concerns |
|---|---|
| Transition of production systems (planning) | **FMECA** |
| Installations (processes, sequence, assets) | Operational Readiness Testing (sequenced plan) |
| **Integrated Logistics Support (ILS)** | Operational Modes (test, on-off, boot-up) |
| Operations (**clinical-admin-technical** use) | Interfaces (inter, intra, environment) |
| Maintenance (system support) | Software (workflow, accuracy, latency) |
| System Upgrade Strategy and Plans (data collection and lessons learned) | Field Service Support (timely, access, correct) |
| | Causalities (faults, failures, procedural) |

> "Operations" is explicitly **clinical-administrative-technical** use, not just technical.
> That phrasing is the answer to objective 2 and recurs in the module overview.

### Installation concepts (slide 9)

Titled **"Installations/O&M: Emulators and Duplicate Systems"**, showing two parallel
**Baseline** stacks. The concept: you install against a maintained duplicate of the
production baseline, so that changes and faults can be reproduced off the live system.

### The remote cardiac monitoring O&M system (slides 10–11) — ten elements

The instructor's own worked example, in two halves:

1. **Stakeholder Alignment & Governance** — roles of clinicians, IT staff, patients,
   device manufacturers and telecom providers; oversight committees for clinical,
   technical and regulatory alignment.
2. **Patient Onboarding & Training** — instructions for the home transmitter,
   connectivity and troubleshooting; privacy, consent and response protocols.
3. **Connectivity & Infrastructure Readiness** — verify cellular/Wi-Fi pathways;
   **redundancy plans for connectivity failures**.
4. **System Integration with Clinical Workflows** — EMR, dashboards, alert systems; how
   clinicians receive, triage and act on alerts.
5. **Cybersecurity & Data Privacy** — HIPAA-compliant transmission, encryption, storage;
   breach detection and reporting.
6. **Monitoring & Escalation Protocols** — alert thresholds; urgent versus routine
   escalation workflows.
7. **Maintenance & Support Plan** — helpdesk for patients; system updates, **transmitter
   firmware upgrades**, server patching schedules.
8. **Performance Metrics & Monitoring** — KPIs: **transmission success rate, alert
   response time, patient adherence**.
9. **Contingency & Recovery Planning** — backup protocols if telecom or servers fail;
   **alternate patient contact methods such as phone check-ins**.
10. **Regulatory & Compliance Assurance** — FDA device monitoring guidelines; audits for
    HIPAA, data integrity and device reporting.

### FMECA and the fishbone (slides 12–13) — objective 3

**FMECA** = Failure Mode, Effects and Criticality Analysis. His process, in order:

1. **Define Problem**
2. **Development Investigative Tool**
3. **Localize Failure Candidates**
4. **Experiment Possible Failure Modes**
5. **Isolate Cause**

**The generic Ishikawa fishbone** has the classic six spines, Cause on the left and
Effect on the right, with **primary and secondary cause** branches labeled:

> **Equipment · Process · People · Materials · Environment · Management**

**Applied to the remote cardiac monitoring system (slide 13)** he replaces those six
with **five domain spines** and a concrete problem:

| Problem: **Missed / Delayed Data Transmission** | Causes on that spine |
|---|---|
| **Patient** | forgets instructions; transmitter unplugged |
| **Device** | transmitter malfunction; pacemaker battery failure |
| **Connectivity** | intermittent dropouts; poor Wi-Fi/cellular signal |
| **IT Systems** | data backlog; server outage |
| **Clinician Workflow** | escalation delay; alert missed by staff |

> **This is the single most reusable slide in the deck.** The problem he picks —
> missed or delayed data transmission — is the same failure as PD-RPM's silent gateway
> (risk R-1 in M5A2) and the phantom Sunday outage in M6A3. His five spines map almost
> exactly onto the three languages identified there, plus the patient.

### ILS — the nine elements (slides 14–15)

Worked against the remote cardiac monitoring system:

1. **Supply Support** — home transmitters, spare units, replacement leads, consumables;
   supply chains for timely replenishment and emergency replacement.
2. **Maintenance Planning** — preventive and corrective schedules for transmitters,
   servers and software; remote troubleshooting and escalation to in-clinic service.
3. **Technical Data Management** — manuals, troubleshooting guides, training documents;
   **version control** for software, security patches and workflow updates.
4. **Support & Test Equipment** — diagnostic tools, monitoring dashboards, **remote test
   utilities to validate device-to-server connectivity**.
5. **Training & Education** — patient education on setup, connectivity and compliance;
   clinician training on dashboards and escalation.
6. **Computer Resources & Software Support** — EMR integration, server redundancy,
   security patches, HIPAA/FDA compliance, ongoing updates.
7. **Manpower & Personnel Support** — staffing for technical support, monitoring centre
   personnel and clinical escalation; **cross-train for resilience against shortages**.
8. **Facilities & Infrastructure** — home setup (power, Wi-Fi/Ethernet); hospital IT
   facilities for hosting, monitoring stations and secure storage.
9. **Packaging, Handling, Storage and Transportation (PHS&T)** — safe packaging for
   distribution; **secure handling and storage of decommissioned equipment, biohazard
   waste protocols**.
10. **Design Interface & Lifecycle Management** — feed ILS experience back into future
    design; plan transmitter upgrades, battery replacement, **end-of-life recycling**.

> He lists ten bullets under the ILS heading. The classical ILS element set is usually
> given as nine or ten depending on the source; count what is on the slide, not from
> memory.

### INCOSE transition (slides 17–21)

> The purpose of the **Transition** process is to **establish a capability for a system
> to provide services specified by stakeholder requirements in the operational
> environment**.

- Transition **installs the SoI into its operational and maintenance environment**,
  making it an integral part of the acquiring organization's systems, business processes
  and capabilities.
- It **coordinates with verification and validation performed in the target
  environment**, with operation and maintenance of new systems, and with **disposal** of
  what is no longer needed.
- **Transition may identify system requirements and design gaps**, and may drive changes
  that augment the initial stakeholder and system requirements. *The same sentence
  appears for Operation and for Maintenance — three times in the deck.*
- Transition is **not limited to the SoI going into service**: each system element
  undergoes transition as it is integrated into a larger element, formalized in
  agreements between prime contractors and subcontractors. *(Slide 20 prints this
  paragraph twice — a duplication, not two different points.)*

**Provisional operation, also called "burn-in" (slide 21)** — a phase sometimes included
in transition, letting operations get used to the new system **before acceptance**,
producing concurrent and iterative application of Transition and Operation. What gets
assessed during it: **User Experience · Data I/O · Analysis · Accuracy · Latency ·
Training · User Feedback**, moving from a *Provisional Operational System* to a *Final
Operational System*.

### INCOSE operations and maintenance (slides 23–28)

> The purpose of the **Operation** process is to **use the system to deliver its
> services**.

> The purpose of the **Maintenance** process is to **sustain the capability of the system
> to provide a service**.

**That pair is the answer to objective 2.** Operation *delivers*; Maintenance *sustains*.
The deck says twice that the two are **concurrent**.

- Operation: the SoI functions as an integral part of the operating organization and
  contributes to Business or Mission Analysis by cooperating with human operators and
  interfacing systems.
- "**Successful operation of the SoI as a part of the operating organization is the
  ultimate goal of SE.**"
- During operation the SoI interfaces with other systems that **are SoIs in their own
  right, and their life cycles must be coordinated** with yours.
- Maintenance includes **operations support, logistics, and material management** to
  sustain quality, performance and availability, and must be **integrated into the
  operating organization's existing support and logistics networks**, including
  **sustaining the skills and competencies** of O&M personnel.

**The three ICOM frames:**

| | Transition (19) | Operation (25) | Maintenance (27) |
|---|---|---|---|
| Inputs | life cycle concepts; system interface definition; **verified system**; verification report; **validated system**; validation report; training materials | life cycle concepts; **installed system**; trained personnel; transition report; maintenance and logistics report | life cycle concepts; **operational system**; trained personnel; operation report |
| Activities | prepare for the transition; perform the transition; manage results | prepare for operation; perform operation; manage results; **support stakeholders** | prepare for maintenance and logistics; perform maintenance; **perform logistics support**; manage results |
| Outputs | transition strategy; **installation procedure**; **installed system**; **trained personnel**; constraints on solution; requirements imposed on enabling systems; traceability mapping; report; records | operation strategy; operation procedure; **operational system**; constraints; requirements on enabling systems; traceability mapping; report; records | maintenance and logistics strategy; procedure; **maintained and sustained system**; constraints; requirements on enabling systems; traceability mapping; report; records |

> The chain is visible in the inputs and outputs: Transition outputs an **installed
> system** and **trained personnel**, which are Operation's inputs; Operation outputs an
> **operational system**, which is Maintenance's input; Maintenance outputs a
> **maintenance and logistics report**, which feeds back into Operation.

### Senge ch. 16 — the systems citizen (slide 32)

A four-part diagram:

- **Seeing Systems** (top)
- **Talking Across Boundaries** (left)
- **The System Seeing Itself** (right)
- **Living as if WE are the System** (bottom, spanning)

> "Talking across boundaries" is the same idea as M9A3's becoming bicultural; that
> paper can be cited rather than repeated.

### Take-aways (slide 33)

- **Operational and in-service systems are the goal** (JHU/INCOSE)
- Ensuring robust operational support is required for a successful system end-game
- **Strong ILS helps ensure lower risk operational systems**
- **Maintenance, monitoring and upgrade planning is foundational for system continuity**
- Practicing being a system citizen helps organizational, team and system success

## Status

| Item | Status |
|---|---|
| Overview, objectives, to-do | ingested |
| Readings page | ingested |
| Slide deck (34 pp) | ingested |
| **The three M11 assignment prompts and rubrics** | **not supplied** |
| **INCOSE quiz #10** | **not supplied** |
| Lecture video list | not supplied |
| Senge ch. 16, Kossiakoff ch. 19 | not supplied |

## Carry-forward into Module 11

| Already produced | How it feeds an O&M deliverable |
|---|---|
| **M5A2** risk R-1 silent gateway and its mitigations | the fishbone problem on slide 13 is the same failure; R-1's causes populate the spines |
| **M6A3** phantom Sunday outage, three languages | a worked root-cause case already written; the fishbone formalizes what that review did informally |
| **M7A1** IR-5 mains and 24-hour ride-through, IR-2 store-and-forward | the connectivity and device spines, and the contingency element of the O&M list |
| **M3A1** KPPs, especially Aₒ ≥ 0.98 and alert latency | the performance metrics element: transmission success rate, alert response time, adherence |
| **M8A1 / M8A2** integration and test, stage S8 operational validation | S8 is exactly INCOSE's provisional operation / burn-in phase |
| **M9A1** transition items, **M10A3** configuration management | technical data management and version control within ILS |
| **M7A3** DR-4 field maintainability, DR-5 replaceable radio | maintenance planning and supply support |

## Likely shape of the three assignments

Objectives 2, 3 and 4 are each concrete and each has a slide behind it. Expect:

- an **operations versus maintenance** piece, or an O&M plan for the remote care system
  against the ten-element list,
- a **FMECA or fishbone** applied to a named PD-RPM failure, and
- an **ILS** deliverable against the nine or ten elements, or an installation concept.

Objective 5 points at a Senge ch. 16 systems-citizen reflection, matching the pattern of
M6A3 and M9A3.

> Unlike Modules 9 and 10, **this module's material fits PD-RPM without strain**. The
> instructor's own worked example is a remote cardiac monitoring system with home
> transmitters, connectivity, dashboards and escalation — structurally the same problem.
> No hedging is needed here; the fishbone problem he chose is literally PD-RPM's R-1.
