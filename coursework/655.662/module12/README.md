# Module 12 — Security and Closure

Roadmap position: **(12)** of 13, the **first box in the Systems Coda** band, after
(11) System Operational Support with ILS and Maintenance and before
(13) System Frontiers and Thinking.

> This module focuses on system security — physical, cyber, and information. The system
> security discussion revolves around **remote healthcare and the vulnerabilities and
> safeguard-strategies** (JHU/INCOSE). Also, final reflective thoughts around systems
> frontiers regarding systems engineering and thinking.

## Objectives

| | |
|---|---|
| 12.1 | Define system security (JHU). |
| 12.2 | Delineate system security systems engineering (JHU/INCOSE). |
| 12.3 | Enumerate security systems (JHU/INCOSE). |
| 12.4 | Identify remote care system security and vulnerabilities (JHU). |
| 12.5 | Discuss system "Frontiers" for healthcare. |

The Canvas objective list and the deck's list (slide 5) agree exactly this time — no
numbering slip, unlike Module 11.

## Readings

- **Senge, ch. 17** — Frontiers.
- **Flanigan, Seymour, Biemer & Kossiakoff, ch. 22.**
- INCOSE SEH 5th ed., **§3.1.12**, plus a word search on **"security"** for overall impacts.

> Canvas says these satisfy learning objectives 1–5, i.e. the whole module.

## To-Do

1. Review the instructional materials and readings.
2. **Continue** working on the Team Assignment.
3. Complete the **three written assignments** (due Day 7).

> **No INCOSE quiz this module.** Quizzes ran #3–#10 across Modules 3–11; the Module 12
> to-do list has three items and no quiz. Synchronous session moved to **Tuesdays, 6–7 pm
> Eastern** (earlier modules listed a different day).

---

## Deck map — `655-662-IHSE-INCOSE-Module12-v3.0.2_EDITED.pdf`, 22 slides

| Slides | Content |
|---|---|
| 1–2 | Title; the 13-box roadmap with **(12) Security and Closure** highlighted |
| 3–6 | Agenda and objectives |
| **7–12** | **JHU System Security** |
| 13–17 | **INCOSE System Security Engineering** |
| 18–20 | **5th Discipline — Frontiers** (Senge ch. 17) |
| 21 | Take Aways |
| 22 | Closing |

---

## JHU System Security (slides 7–12)

### The remote-care security model

Slides 7 and 10 carry the same three-ring diagram, which is the module's organizing
picture and maps straight onto any remote monitoring system:

| Ring | Name | What sits there |
|---|---|---|
| **Level 1** | sensor level | embedded sensors, wearable and implantable sensors, the patient bed |
| **Level 2** | coordination level | local server, mobile handset |
| **Level 3** | access level | medical professionals, central servers, the internet, medical staff |

### Six security concerns (slide 7, drawn onto the signal chain on slide 8)

1. **Interface Analysis** — drawn across the whole chain
2. **Access to the System**
3. **Physical Security** — drawn at the clinician end
4. **Data Security** — drawn at *both* ends, in transit outward and inward
5. **Operational Security**
6. **Security Framework**

> Slide 8 is worth copying as a diagramming pattern: the same device-to-gateway-to-server
> -to-workstation chain used all course, with the six concerns labelled against the point
> on the chain where each one bites.

### Security Framework — six elements (slide 9)

- **Threat-Impact Spectrum**
- **Credentials / Physical Access**
- **Information Access**
- **(Inter/Intra)Connections**
- **Cyber-Physical**
- **Resilience**

### System Engineering Security — eight lifecycle stages (slides 10–12)

Security is not a phase; it is applied at every stage:

| Stage | Lifecycle band (slide 11) |
|---|---|
| Security Requirements | Concept Development |
| Security Design | Concept → Engineering Development |
| Security Integration | Engineering Development |
| Security Testing | Engineering Development |
| Security in the Supply Chain | Post Development (slide 12) |
| Security in Operations | Post Development |
| Security in Maintenance | Post Development |
| Security in Disposal | Post Development |

Slide 11 sets the first four against the familiar Concept Development → Engineering
Development → Post Development banner with its operational-deficiencies-in,
installed-operational-system-out flow. **This is the slide that answers objective 12.2.**

---

## INCOSE System Security Engineering (slides 14–17)

### Two definitions of SSE (slide 14)

> **System Security Engineering (SSE)** is an approach that **identifies, protects from,
> detects, responds to, and recovers from** anomalous and disruptive events, including
> those in a cyber contested environment.

> **SSE** is focused on ensuring a system can **function under** anomalous and disruptive
> events associated with **misuse and malicious behavior**.

The five verbs in the first definition are the NIST Cybersecurity Framework functions in
order — Identify, Protect, Detect, Respond, Recover. Useful shape for an answer.

### Anomalous and disruptive events (slide 15)

Threats are "many and varied" and split two ways:

| | |
|---|---|
| **External** | theft, denial of service attacks, power interruptions |
| **Internal** | user actions, supporting systems |
| **Unintentional** | misuse |
| **Intentional** | malicious |

### Physical security (slide 16)

- Protects from **unauthorized access, misuse, or damage caused by physical actions and
  events** — theft, vandalism, intrusion.
- Protects facilities, equipment, resources and personnel through **multiple layers of
  interdependent systems**: surveillance, intrusion detection, deterrent systems, security
  guards, protective barriers, locks, access control.
- **Antitampering features** on hardware detect unauthorized opening or altering of the
  packaging, either to confirm the content is authentic or to trigger actions that protect
  sensitive information in the device.

### Cybersecurity and trustworthiness (slide 17)

- **Cybersecurity** — the **confidentiality, integrity, and availability** of information
  assets. Security management includes controls: policies, practices, procedures,
  organization structures, and software.
- **Trustworthiness** — a concept that includes **privacy, reliability, resilience, safety,
  and security**, therefore worthy of being trusted to fulfill whatever critical requirements
  may be needed for a system element, system, network, application, mission, business
  function, enterprise or other entity.

> Note the relationship the deck sets up: cybersecurity is CIA of information;
> trustworthiness is the wider property that *contains* security alongside privacy,
> reliability, resilience and safety. An answer that treats them as synonyms misses the
> point of slide 17.

---

## Senge ch. 17 — Frontiers (slides 19–20)

Five claims, with the two side labels **"Embodying Nature's Patterns"** and
**"Next Generation Leaders"** running down the right of both slides.

1. **Learning organizations must push beyond boundaries.** 'Frontiers' represent the edges
   of current knowledge and practice. True learning organizations experiment with new ideas
   and avoid settling into comfort zones.
2. **Integration of the five disciplines is essential.** Systems thinking, personal mastery,
   mental models, shared vision and team learning must be integrated together for deeper
   learning and resilience.
3. **Complexity and interconnectedness demand systems thinking.** At the frontiers,
   organizations face complexity from globalization, technological shifts and ecological
   interdependence — requiring holistic approaches to avoid fragmented, short-term fixes.
4. **Sustaining deep change requires new leadership models.** Leaders at the frontiers act
   as **designers, stewards, and teachers**. They build trust, foster collective
   intelligence, and create conditions for learning, not command-and-control structures.
5. **Learning organizations have a moral and global responsibility.** Frontiers extend
   beyond organizations to society; learning organizations contribute to solving global
   issues like sustainability, equity, and long-term societal health.

> Point 4 is the same designer/steward/teacher triad as Senge ch. 18, which Module 10
> covered. Ch. 17 adds the outward turn: points 3 and 5 push past the organization's own
> boundary.

### >> This is the chapter the team project's top rubric band names <<

The written-report rubric's **191–200 Outstanding** band requires the report to
"seamlessly integrate **Senge's Chapter 17 'Futures' perspective** with Kossiakoff's
lifecycle framework." Canvas and the deck both call it **Frontiers**; the rubric calls it
Futures. Same chapter.

Slides 19–20 are therefore the source material for the team report's Section 16, and the
lifecycle to integrate it with is the same 13-box roadmap on slide 2 that the report is
already structured around. The join is available directly: box (13) is literally named
**System Frontiers and Thinking**, so the report's closing section and Senge ch. 17 land
on the same box.

---

## Take Aways (slide 21)

1. **All systems have vulnerabilities** (JHU/INCOSE).
2. **Analyzing systems is critical** to assess vulnerabilities (JHU/INCOSE).
3. **Security systems engineering creates a comprehensive view** of vulnerabilities
   (JHU/INCOSE).
4. **Security frameworks and systems can be carefully utilized** to address vulnerabilities
   (JHU/INCOSE).
5. **Thinking in system frontier helps forecast needs and solutions.**

---

## Carry-forward from earlier modules

| Earlier work | Applies here |
|---|---|
| **M7A2** software security | IEC 62304, ANSI/AAMI SW96, FDA 2023 cybersecurity guidance, SPDF, SBOM in SPDX/CycloneDX, SAST/DAST — all of it is the Security Requirements/Design/Testing stages on slide 10 |
| **M7A1** interface requirements | slide 7's "Interface Analysis" is the same analysis, read for threats instead of for data |
| **M8A1 / M8A2** integration and test | Security Integration and Security Testing stages |
| **M9 / M10** production and transition | Security in the Supply Chain |
| **M11** ILS, FMECA, fishbone | Security in Operations, Maintenance and Disposal; FMECA transfers to threat analysis |
| **M11** Senge ch. 16, systems citizen | ch. 17 point 5 is the same outward turn, one chapter on |

PD-RPM boundary decisions stay as they are: cycler outside, EHR outside, nephrologist
holds clinical authority, acknowledged system of systems.

---

## The three assignments

| | Assignment | Ask | Length | Points | Status |
|---|---|---|---|---|---|
| **M12A1** | Problem Set 22.1 | Kossiakoff Problem 22.1 for the remote care system | **2 pages** | 10 | **done** |
| **M12A2** | Problem Set 22.3 | Kossiakoff Problem 22.3 for the remote care system | **2 pages** | 10 | **done** |
| **M12A3** | 5th Discipline Futures | Senge ch. 17: three critical system "Futures" within healthcare | **2 pages** | 10 | **done** |

### M12A1 — Problem 22.1

Due Monday 11:59 pm, one attempt, file upload.

> **Problem 22.1, verbatim:** "Given a security system to protect a building, what external
> entities and concerns would affect the building's system? Utilize a context diagram to
> assist development of your system."

The text arrived after the draft was built against the grading criteria, and confirmed it.
Note the substitution: the book poses a **building security system**, and the assignment
directs the same question at the remote care system. The opening now says so. "Utilize a
context diagram **to assist development**" is why the closing section is about influence on
development rather than about the diagram itself.

The rubric's bands, and what the 10-point band requires:

| Points | Level | What it wants |
|---|---|---|
| 0–3 | None | nothing on external entities, concerns or context diagram |
| 4–6 | Limited | a few entities, vague, little or no context diagram |
| 7–8 | Fair | several relevant entities and concerns, some attempt at a diagram, partial application |
| 9 | Good | multiple entities and concerns, **their influence on system development**, a clear diagram, solid SE application |
| **10** | **Excellent** | **comprehensive** entities (patients, caregivers, hospitals, insurers, telecom providers, regulators) and concerns (**interoperability, cybersecurity, compliance, reliability, usability**), a **professional-quality context diagram integrated with narrative**, strong application of Kossiakoff's process, holistic and well-structured |

How the deliverable answers it:

- **Figure 1** is a black-box context diagram with **twelve external entities** arranged by
  relationship kind — home segment left, clinical and enterprise right, controls above,
  supporting services below. Solid arrows are boundary flows, dashed arrows are controls.
  Interface IDs **IR-1 to IR-5 are carried forward from M7A1**, so the diagram is
  continuous with the interface register rather than a fresh invention.
- All six entity types the rubric names are present, plus the cycler, the mains supply,
  the cycler manufacturer, the supplies vendor and the clinician workstation.
- **Table 1** gives each entity, what crosses the boundary, and the concerns it creates.
- **Table 2** regroups the same material under the rubric's own five concern words and
  states what each **forces into the design** — that is the "influence on development"
  clause of the 9- and 10-point bands.
- A security section ties the diagram to **objectives 12.1–12.4**: every arrow is a
  boundary crossing, so the context diagram enumerates the attack surface and is the input
  to slide 7's **Interface Analysis**. IR-2 is the confidentiality and availability
  exposure, IR-1 the integrity exposure, IR-3 the consequence multiplier.
- The closing point: **eight of the twelve entities have no contractual relationship with
  the program**, so engineering has no leverage over them and the work shifts to
  agreement-making, tolerance and instrumentation.

Built with `m12a1_figure.js` (SVG → PNG) and `build_m12.js` (`build_m11.js` plus a `fig`
block for both output paths). **Verified 2 pages in both the print PDF and the .docx.**

### M12A2 — Problem 22.3

> **Problem 22.3, verbatim:** "Which would be the most critical security type during the
> initial development phase of a system? Why would this be critical?"

The text arrived after the draft was built against the grading criteria, and confirmed it.
One refinement followed: the opening now names the type in the course's own vocabulary —
physical, cyber, information, and the deck's six security concerns — answers **data
security**, and only then sharpens to the property inside it.

| Points | Level | What it wants |
|---|---|---|
| 4–6 | Limited | a security type named vaguely, e.g. just "cybersecurity" |
| 7–8 | Fair | a relevant type with partial reasoning |
| 9 | Good | a critical type with strong justification, **why it matters in the early development phase**, good SE integration |
| **10** | **Excellent** | **the most critical** type, connected to **patient safety, regulatory compliance and system integrity**, justified **during initial development**, with technical *and* systems engineering reasoning from **Kossiakoff's framework**, showing deep understanding of healthcare vulnerabilities |

**The answer chosen: integrity of the clinical data path.** Deliberately not the reflexive
one. The argument:

- PD-RPM holds no clinical authority — it is a decision-support path, so the property that
  makes it safe is that what comes out is faithful to what went in.
- A three-property table (integrity, confidentiality, availability) against PD-RPM, with a
  decisive final column: **can it be retrofitted?** Encryption and access control are
  layers; provenance is structural. Confidentiality failures are severe but reportable and
  recoverable; availability failures are visible and already have a designed response
  (device-silent status); **an integrity failure is silent by construction.**
- Three interfaces carry the exposure — IR-1 (unmodifiable Class II device, firmware
  schema drift), IR-2 (72 h buffering plus a public carrier), IR-3 (the record of truth).
- **Why during initial development**, three converging arguments: the course places
  Security Requirements in Concept Development; Kossiakoff's cost structure makes
  architectural properties irreversible; and the HIPAA Security Rule's integrity standard
  plus the software safety classification are both set before detailed design.
- **A worked failure end to end** — a firmware revision reorders fields and changes units,
  the record stays well-formed, net ultrafiltration reads normal for a patient who is
  declining, no alert fires, the alert-latency KPP is met perfectly on wrong data, and the
  values cross IR-3 into the EHR. *A confidentiality control would not have touched this;
  an availability control would have reported the system fully healthy, because it was.*
- **Proving it** — the insight that integrity requirements are verified by demonstrating
  the system **refuses** things, which makes them negative tests, and a negative test can
  only be written against a requirement that named the rejection behavior. Another reason
  the decision cannot wait.

Verified 2 pages in both the print PDF and the .docx.

### M12A3 — 5th Discipline Futures

> **The ask:** "5th Discipline Chapter 17: What do you see as 3 critical system 'Futures'
> within Healthcare?"

Satisfies learning objective 5 alone, not 1–5 like the other two. The 10-point band wants
three futures, each well-justified and forward-looking, integrating **healthcare systems
engineering principles with Senge's framework of systemic frontiers**, and showing
**technological, organizational and societal** implications plus creativity and foresight.
Its 9-point examples are the obvious four: AI-enabled care, integrated telehealth,
personalized medicine, learning health systems.

**The selection test used, taken from the chapter itself:** a frontier is the edge of
current knowledge and practice, so a future is critical only if it **breaks something we
currently rely on**, not if it merely accelerates what we already do. The three chosen:

| Future | SE assumption it breaks | Senge frontier |
|---|---|---|
| **Learning health system** — care that revises itself from its own operation | that a fielded system has a stable configuration baseline to verify and maintain against | pushing beyond existing boundaries; integrating the five disciplines |
| **The home as a clinical site** | that the operational environment can be specified, surveyed and controlled | moral and global responsibility — answerable for who it reaches and who it leaves out |
| **Clinical judgment shared with machines** | that verification describes a system whose behavior is fixed at the moment of test | mental models made explicit and tested; leaders as designers, stewards and teachers |

The strongest single connection: **a machine learning model is a mental model** — Senge's
second discipline — made explicit, operationalized and applied at a scale no individual
clinician could reach. The frontier is not whether it works but whether institutions
develop the practice of surfacing and testing those models.

Closes on practical foresight, which the top band asks for by name: specify for change
rather than a frozen state, make reach a requirement rather than a report, and treat model
provenance as an interface. Each is cheap early and near impossible to retrofit, which is
the same argument the module makes about security.

Verified 2 pages in both the print PDF and the .docx.

## Gaps — what has not been supplied

| Item | Status |
|---|---|
| Kossiakoff ch. 22 body text | not supplied; both problem statements now in hand and both confirmed the drafts |
| Lecture video list (Videos tab of the readings page) | not supplied |
| Kossiakoff ch. 22 text | not supplied; deck covers the JHU half |
| INCOSE SEH §3.1.12 text | not supplied; §3.1.12 is not named in the deck |
| Senge ch. 17 text | not supplied; slides 19–20 give five claims, no page references |
| Module 6 discussion prompt, quiz #5 | still outstanding from earlier |

### One citation discrepancy worth settling

Three author orderings for the course text are in play:

| Source | Order |
|---|---|
| **Canvas, Module 12 readings page** | Flanigan, D. A., Seymour, S. J., Biemer, S. M., & Kossiakoff, A. |
| Most of this coursework | Kossiakoff, A., Biemer, S. M., Seymour, S. J., & Flanigan, D. A. |
| Team report Part A (carried from 1.2) | Kossiakoff, A., Seymour, S. J., Flanigan, D. A., & Biemer, S. M. |

Canvas is what the instructor wrote, and the assignment sheet has an explicit plagiarism
and citation section. Settle one order against the book's title page and use it everywhere,
in the team report especially.
