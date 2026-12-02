// Integration Defect Register — companion to the Part A integration.
// This document is NOT part of the submitted report. It is the working list
// for the team, raised at integration and held for the team's decision.
const TITLE = 'HFRMS Integration Defect Register';
const SUBTITLE = 'Raised during Part A integration (Sprints 1 and 2) · for team decision at the Dec 6 review';
const COURSE = 'EN.655.662 — Team Gold — compiled by Vance Vanvolkenburgh, documentation integration';
const TEAM = ''; const MEMBERS = '';

const blocks = [

['p', 'This register lists every inconsistency found while integrating the Sprint 1 and Sprint 2 artifacts into the combined report, plus items in Sprint 3 and 4 artifacts that bear on the front half. **Nothing in this list has been changed in anyone\'s source artifact.** The integrated draft carries the team\'s technical content exactly as its authors wrote it, including the items below, so that corrections are made deliberately by their owners rather than silently by the integrator.'],

['p', 'Items are grouped by what they cost. Group A affects the grading band directly. Group B affects the traceability criterion the top band names explicitly. Group C and D are consistency and editorial. The **Fix** column is a proposal, not a decision.'],

['h1', 'A. Rubric-level gaps'],

['p', 'The written-report rubric is 200 points. The 151–180 "Good" band requires "clear application of Kossiakoff\'s process with some integration of Senge\'s principles." The 181–190 "Excellent" band requires "explicit application of both Kossiakoff and Senge concepts." The 191–200 "Outstanding" band requires the report to "seamlessly integrate Senge\'s Chapter 17 \'Futures\' perspective with Kossiakoff\'s lifecycle framework."'],

['tbl', {cap: '', head: ['#', 'Finding', 'Evidence', 'Proposed fix', 'Owner'],
  widths: [5, 27, 26, 28, 14], boldFirst: true,
  rows: [
    ['A1', 'Senge is effectively absent from the report. Kossiakoff is cited in 7 of 20 artifacts; Senge in 1 (4.7 Operational Transition Plan). Senge ch. 17 appears nowhere.',
     'Full-text search of all 20 .docx/.pdf artifacts in the team share.',
     'Part A now carries a Senge section (2.8, shared vision and team learning, ch. 10–11). Section 16 must carry ch. 17 explicitly, tied to the Kossiakoff lifecycle. Without it the report caps near the Fair band.',
     'Vance (done),\nYuhao / Rebecca'],
    ['A2', 'Deliverable element 4 requires architectures "with Interfaces and Information Support." The operational architecture (2.2) shipped as a figure with no interface or information table.',
     'Assignment sheet, element 4; artifact 2.2 folder contains only .drawio and .png.',
     'Added as Table 7 in Part A. Check that both physical architectures carry an equivalent interface table.',
     'Vance (done),\nCaitlin / Mai'],
    ['A3', 'Lifecycle boxes 6–7 (advanced development; interface, software and design requirements) and 10–12 (production, ILS and maintenance, security and closure) have no owner and no draft.',
     'Project plan has no item for them; the lifecycle structure exposes them as holes.',
     'Not required by the eight deliverable elements, so the cheapest resolution is short bridging sections rather than new analysis. Assign at Dec 6.',
     'Team'],
  ]}],

['h1', 'B. Traceability defects'],

['p', 'The top band requires that "use-cases, needs, requirements, and KPPs are fully aligned and traceable." The requirements traceability matrix is the artifact a grader checks that against, and it is checkable in a single pass. Each row below was verified against the level 1 functional diagram, the N-squared diagram and the requirement text.'],

['tbl', {cap: '', head: ['#', 'Finding', 'Why it is wrong', 'Proposed fix', 'Owner'],
  widths: [5, 27, 26, 28, 14], boldFirst: true,
  rows: [
    ['B1', 'The level 1 RTM has no F13 column. Its header runs F1 through F12.',
     'The functional diagram and the N-squared diagram both carry 13 functions. F13 Display System Data therefore traces to no requirement at all.',
     'Add the F13 column and allocate at least OR19 (device and gateway connectivity status) to it.',
     'Will'],
    ['B2', 'OR9 traces to F8 Store Data.',
     'OR9 is the validation requirement: "validate required fields and identify incomplete, duplicate, or invalid observations." F7 is literally named Validate Data.',
     'Re-allocate OR9 to F7.', 'Will'],
    ['B3', 'OR13 traces to F11 Display Clinical Data.',
     'OR13 is "apply clinical review criteria derived from approved care protocols." F10 is literally named Apply Review Criteria.',
     'Re-allocate OR13 to F10.', 'Will'],
    ['B4', 'OR12 traces to F10 Apply Review Criteria.',
     'OR12 is the clinician dashboard displaying longitudinal trends. F11 is Display Clinical Data.',
     'Re-allocate OR12 to F11.', 'Will'],
    ['B5', 'OR10 traces to F9 Generate Patient Identifier.',
     'OR10 is "maintain an accessible 30 days longitudinal history." That is storage, F8.',
     'Re-allocate OR10 to F8.', 'Will'],
    ['B6', 'OR22, OR23 and OR24 all trace to F9 Generate Patient Identifier.',
     'These are audit retention, EHR transmission and data warehouse delivery. None of them generates an identifier; all three are storage and interface obligations.',
     'Re-allocate to F8 Store Data.', 'Will'],
    ['B7', 'OR6 traces to F5 Compile Patient Data.',
     'OR6 requires association with "a unique enrolled patient identifier." F9 is named Generate Patient Identifier.',
     'Allocate OR6 to F9, or to F5 and F9 jointly if compilation is where the association is applied.',
     'Will'],
    ['B8', 'KPP3 traceability is identical to KPP2\'s.',
     'KPP3 (Data Accuracy and Integrity) traces to "ON6, ON8; OR13–OR15". OR13–OR15 are review criteria, notification and disposition, and they are what KPP2 traces to. Accuracy, attribution, timestamp and completeness are OR6, OR7 and OR9.',
     'Change KPP3 traceability to ON6, ON8; OR6, OR7, OR9.',
     'Rebecca'],
    ['B9', 'Trade study 3.2.1 mis-states KPP4.',
     'It lists "KPP4 – 99% of patients complete a symptom report in 2 minutes or less." KPP4 is connectivity and data recovery. The symptom-report figure belongs to OR5, which specifies 90%, not 99%.',
     'Correct the trade study\'s KPP reference, and check the other evaluation criteria against the KPP list.',
     'Will'],
  ]}],

['h1', 'C. Architecture consistency'],

['tbl', {cap: '', head: ['#', 'Finding', 'Evidence', 'Proposed fix', 'Owner'],
  widths: [5, 27, 26, 28, 14], boldFirst: true,
  rows: [
    ['C1', 'The level 2 diagram now allocates Privacy & Security Regulations to 7.2, 7.4 and 7.6. Level 1 does not allocate that control to F7.',
     'Level 1 routes Privacy & Security Regulations to F3, F4, F5, F6, F8 and F11 only. The team\'s own allocation rule puts it on "external system inputs, outputs, or storage, and functions that transmit over networks" — F7 is none of those.',
     'Either remove the control from level 2, or add it to F7 at level 1 and widen the rule to cover functions that read stored patient data. Level 1 is the authority, so option one is the smaller change.',
     'Vance / Will'],
    ['C2', 'The 1.2 document contains two different work breakdown structures.',
     'The text and the level 1 banner give six branches ending in 1.6 Integration and Security. The decomposition figure gives seven branches including Test and Integration and Risk Management, and omits Integration and Security.',
     'Decide which WBS is the real one and redraw or rewrite the other. Both are currently in the integrated draft as Figures 3 and 4.',
     'Elisa / Rebecca'],
    ['C3', 'The context diagram lists "PA pressure" as a physiological input.',
     'Pulmonary artery pressure sensors are explicitly out of scope, decided at the Nov 1 meeting and stated in section 2.4.3.',
     'Remove PA pressure from the context diagram input list.',
     'Elisa / Rebecca'],
    ['C4', 'No heart-rate device appears in the level 1 physical architecture.',
     'OR3 requires heart rate measurements. The physical diagram shows a BP monitor, a scale and a pulse oximeter.',
     'State that HR is derived from the oximeter (or the BP monitor), or add the device.',
     'Caitlin'],
  ]}],

['h1', 'D. Naming and editorial'],

['tbl', {cap: '', head: ['#', 'Finding', 'Proposed fix', 'Owner'],
  widths: [5, 42, 38, 15], boldFirst: true,
  rows: [
    ['D1', 'The system has three names across artifacts: "HFRMS" (most), "RHFMS" (needs and requirements document), and "Remote Heart Failure Monitoring System" (context diagram title). The acronym is transposed between HFRMS and RHFMS.',
     'Standardize on Heart Failure Remote Monitoring System (HFRMS). One find-and-replace per document plus one figure edit.',
     'Vance'],
    ['D2', 'The concept diagram reads "3. HRFMS Platform" — transposed letters. It also carries a stray "Text" label inside the cloud shape and visible canvas gridlines.',
     'Fix the label, delete the stray text box, turn off the grid and re-export.',
     'Elisa / Rebecca'],
    ['D3', 'OR21: "transmit **buffere** observations" and "flag **uncovered** gaps."',
     'buffered; unrecovered. ON9 and Scenario 3 both say unrecovered.',
     'Rebecca'],
    ['D4', 'OR24: "within 24 hours **ofacceptance**."', 'of acceptance.', 'Rebecca'],
    ['D5', 'Level 1 functional diagram control box reads "Privacy & Security **Regulaitons**."',
     'Regulations.', 'Will'],
    ['D6', 'Target population is still undecided after the Nov 8 requirements freeze. Section 2.1 reads "Decide on whether the initial design should include all eligible patients or focus on a higher-risk subgroup."',
     'Decide and rewrite as a statement. Frozen requirements over an open population is a contradiction a grader can see.',
     'Team'],
    ['D7', 'Project plan item 1.5 says 20 operational requirements; 24 were delivered.',
     'Fine in substance. Update the plan, or state in the report that 24 were developed against a planned minimum of 20. Part A takes the second option.',
     'Will'],
    ['D8', 'The 2.3.1 document still contains "Figure (X)" and "(SECTION)" placeholders.',
     'Resolved in the integrated draft; the standalone artifact still has them.',
     'Will'],
    ['D9', 'A copy of the level 2 diagram sits in the 2.3.1 folder as well as 2.3.2.',
     'Delete Functional_Analysis_2_diagram_Final.drawio and .png from the 2.3.1 folder.',
     'Vance'],
  ]}],

['h1', 'E. Notes for the presentation'],

['p', 'The presentation rubric is a separate 100 points and carries two requirements the report does not. **Every team member must present a section** — the 76–80 band requires "all team members present a section" and the 81–90 band requires "all team members present meaningfully." With seven members and a twenty-slide minimum, that is roughly three slides each. The top two bands also penalize cut-and-paste from the report: "no significant evidence of cut-and-paste" at 81–90, "no cutting and pasting from report" at 91–100. Slides must synthesize to executive level rather than excerpt.'],

];

module.exports = { TITLE, SUBTITLE, COURSE, TEAM, MEMBERS, blocks };
