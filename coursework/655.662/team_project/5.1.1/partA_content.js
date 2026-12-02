// =============================================================================
// HFRMS Final Report — Part A (Sprints 1 and 2), the Framing and Concept
// Development half of the integrated team report.
//
// Owner: Vance Vanvolkenburgh, documentation integration, Sprints 1-2.
// Counterpart: Yuhao Hu, documentation integration, Sprints 3-4 (Part B).
//
// SOURCE FIDELITY RULE FOR THIS BUILD
// -----------------------------------
// Technical content from team artifacts is carried through as the authors
// wrote it. No requirement text, traceability mapping, KPP, scope statement
// or figure has been corrected here, including items already identified as
// defects. Every such item is logged in the companion Integration Defect
// Register and is held for the team's decision. Connective narrative,
// section introductions, transitions, the operational-interface table and
// the two reflective subsections are newly written for this integration.
//
// Blocks: ['h1'|'h2'|'h3', text] | ['p', text] | ['bul', [..]] | ['num', [..]]
//         ['tbl', {cap, head, rows, widths, boldFirst}]
//         ['fig', {file, cap, w}]   w = width in inches
//         ['pb']  page break   ['toc']   ['owner', text]
// Inline: **bold**  *italic*
// =============================================================================

const TITLE = 'Heart Failure Remote Monitoring System';
const SUBTITLE = 'A Systems Engineering Study of a Remote Care Capability for Chronic Heart Failure';
const COURSE = 'EN.655.662 — Introduction to Healthcare Systems Engineering';
const TEAM = 'Team Gold';
const MEMBERS = 'Caitlin Costello · Mai Dang · Yuhao Hu · Rebecca Napier · Elisa Penetar · William Ryan · Vance Vanvolkenburgh';

const blocks = [

// ===========================================================================
['toc'],
['pb'],

// ===========================================================================
// PART I — FRAMING
// ===========================================================================
['part', 'Part I — Framing'],

['h1', '1. Introduction'],

['p', 'This report presents a systems engineering study of a remote care capability for patients living with chronic heart failure. It was produced by Team Gold over an eight-week period as the final project for EN.655.662, Introduction to Healthcare Systems Engineering. The study carries a single system of interest, the Heart Failure Remote Monitoring System (HFRMS), from the identification of a clinical deficiency through operational needs, requirements, architecture, trade studies, integration and test planning, risk analysis, and operational transition.'],

['p', 'The report is organized around the systems engineering lifecycle taught in this course (Montoya, 2026) and grounded in the lifecycle model of Kossiakoff et al. (2020). That choice is deliberate. A remote monitoring capability is not a device; it is an arrangement of devices, software, networks, clinical workflow and organizational policy that only produces value when all of those elements are made to work together. Presenting the study in lifecycle order lets the reader follow how each decision constrains the next, which is the central discipline the lifecycle is meant to enforce.'],

['h2', '1.1 The clinical challenge'],

['p', 'Heart failure affects more than 6 million Americans and imposes substantial clinical, economic, financial, and operational burdens on the U.S. healthcare system. Dimitri et al. (2021) reported an estimated annual economic burden exceeding $30 billion, with projections that the costs could triple by 2030. Heart failure is also a major contributor to hospital admissions and 30-day hospital readmissions. The value of remote patient monitoring (RPM) is further recognized through established Medicare reimbursement mechanisms for qualifying remote monitoring services, including the acquisition, transmission, and clinical management of patient-generated data (Dimitri et al., 2021).'],

['p', 'Evidence also suggests that remote monitoring may contribute to reduced healthcare utilization. A 2025 University of Michigan study evaluating 6-month outcomes across 1,139 encounters between November 2020 and August 2022 reported a 59% reduction in the average number of hospital admissions during the six months following enrollment compared with the preceding period (Margosian et al., 2025). The study population included patients with congestive heart failure and hypertension. Although the findings do not establish an equivalent effect for heart failure patients independently, they provide supporting evidence for the potential value of structured monitoring programs.'],

['p', 'The clinical challenge is not simply that heart failure patients experience deterioration. It is that traditional episodic encounters may not provide adequate visibility into physiological changes occurring between visits. A monitoring system can help address that gap by collecting longitudinal measurements, recognizing conditions defined by established clinical protocols, and making data clinically actionable for care teams.'],

['p', 'These challenges establish the operational deficiency the proposed system is intended to address, and they provide the foundation for the stakeholder needs and system capabilities defined in Section 3.'],

['h2', '1.2 Purpose and scope of this report'],

['p', 'The purpose of this report is to demonstrate the application of systems engineering method to a remote healthcare challenge, not to produce a procurement-ready specification. The study therefore develops the artifacts that establish *what* the system must do and *how its elements must relate*, and it carries two representative design decisions through a formal trade study to show the method in use. Where the study stops short of detailed design, it says so.'],

['p', 'The system of interest is scoped in Section 2.5 and bounded in Section 2.7. Two decisions made early are worth stating at the outset because they shape everything that follows. First, the HFRMS supports clinical decision-making but does not independently diagnose patients, prescribe medications, or initiate treatment; clinical responsibility remains with authorized healthcare professionals. Second, the electronic health record, the public communications infrastructure, and the clinical organizations themselves sit outside the system boundary, which makes the interfaces to them a first-order engineering concern rather than an implementation detail.'],

['h2', '1.3 How this report is organized'],

['p', 'The report follows the thirteen-stage lifecycle roadmap used throughout the course, grouped into five bands. Part I frames the problem and the system. Part II develops the concept: operational needs, requirements, key performance parameters, and the operational and functional architectures. Part III covers engineering development: physical architecture, trade studies, integration and test. Part IV covers post-development: production transition, operations, and support. Part V closes with system impacts and a forward-looking assessment.'],

['tbl', {cap: 'Table 1. Report structure mapped to the systems engineering lifecycle.',
  head: ['Band', 'Lifecycle stage', 'Report section'],
  widths: [20, 48, 32], boldFirst: false,
  rows: [
    ['I. Framing', '(1) Introduction to healthcare systems engineering\n(2) Systems, types, and management', '1. Introduction\n2. System framing'],
    ['II. Concept\nDevelopment', '(3) Baseline and operational needs-requirements', '3. Operational needs and requirements\n4. System concept and operational architecture'],
    ['', '(4) Functional construction and analysis', '5. Functional architecture'],
    ['', '(5) Architecture development tools and risk', '6. Physical architecture\n7. Trade studies\n8. Design risk'],
    ['III. Engineering\nDevelopment', '(6) Advanced development\n(7) Interfaces, engineering design, software', '9. Engineering development approach'],
    ['', '(8) System integration, test, and evaluation', '10. Integration approach\n11. Test and evaluation approach\n12. Integration and test risk'],
    ['IV. Post-\nDevelopment', '(9) Transition from design to initial production\n(10) System production', '13. Operational transition and production'],
    ['', '(11) Operational support, ILS, and maintenance', '14. Operations and support\n15. Operations risk'],
    ['V. Systems\nCoda', '(12) Security and closure\n(13) System frontiers and thinking', '16. System impacts and summary'],
  ]}],

['p', 'Sections 1 through 5 of this report, together with the artifacts they present, were integrated from the team\'s Sprint 1 and Sprint 2 work. Sections 6 through 16 were integrated from the team\'s Sprint 3 and Sprint 4 work.'],

['pb'],
['h1', '2. System Framing'],

['p', 'Framing precedes analysis. Before the team could state what the system must do, it had to agree on what the system *is*, who it serves, where its edges fall, and what it is explicitly not responsible for. This section records those agreements. Each of them was made as a team decision and each of them was subsequently treated as fixed, so that later work could build on a stable foundation rather than relitigate the premise.'],

['h2', '2.1 Problem statement and intended users'],

['p', 'Develop a remote healthcare monitoring system for patients with chronic heart failure that integrates physiological measurements and patient-reported information to support early identification of deterioration, timely clinical intervention, and reduction of avoidable hospitalizations. Our target populations are patients with chronic heart failure receiving outpatient care. Decide on whether the initial design should include all eligible patients or focus on a higher-risk subgroup (hypertension, cardiovascular conditions, metabolic disorders etc.). Our operating setting is primarily home-based monitoring, with outpatient heart failure clinics, cardiology practices and centralized remote patient monitoring programs conducting clinical reviews.'],

['h2', '2.2 System concept'],

['p', 'The HFRMS is a home-based, multisensor monitoring capability with a centralized clinical monitoring platform. It collects the weight, blood pressure, heart rate, oxygen saturation and patient-reported symptoms, transmits the information securely, validates and stores readings, examines changes over time and presents potential concerns to a clinical care team. Clinicians remain responsible for interpreting the findings and directing patient treatment.'],

['p', 'The concept combines the patient-facing devices and reporting interface, communications, data management, clinical dashboard and notification functions. Already existing approved products may serve as components or interfaces.'],

['fig', {file: 'fig_concept.png', cap: 'Figure 1. HFRMS concept diagram: the patient-to-clinician workflow.', w: 6.4}],

['p', 'Figure 1 reads left to right as a single pass through the capability. A patient at home takes scheduled measurements and reports symptoms; the readings travel over a home gateway to the monitoring platform, which validates, stores and analyzes them; the platform presents trends and raises alerts on a clinical dashboard; and the care team assesses the finding and decides between patient follow-up and clinical escalation. The two outcomes at the bottom of the figure are the point of the system. Everything upstream of them exists to make that decision earlier and better informed than an episodic office visit would allow.'],

['h2', '2.3 Black-box system context'],

['p', 'At the context level, HFRMS is a single system of interest. It exchanges measurements, symptoms, clinical inputs, monitoring outputs and administrative information with external entities.'],

['fig', {file: 'fig_context.png', cap: 'Figure 2. HFRMS context diagram (black-box model).', w: 6.4}],

['p', 'The context diagram makes the system\'s dependencies explicit. Four classes of input cross the boundary inward, four classes of output cross it outward, five external entities interact with the system, and five classes of control or constraint govern how it may operate. Treating the system as a black box at this stage is a deliberate discipline: it forces agreement on the system\'s obligations to its environment before any internal structure is proposed, and it is the diagram against which the functional architecture in Section 5 must later balance.'],

['h2', '2.4 Project scope'],

['h3', '2.4.1 Purpose'],
['p', 'The project develops a systems engineering concept to monitor adults with chronic heart failure outside of traditional clinical settings. It is intended to support earlier identification of physiological deterioration, improved communication of clinically relevant information and timely clinician intervention.'],

['h3', '2.4.2 In scope'],
['bul', [
  'Home monitoring of weight, blood pressure, heart rate, oxygen saturation and reported symptoms.',
  'Integration of compatible connected monitoring devices and patient symptom entry.',
  'Secure transmission, storage, validation, trend analysis and retrieval of measurements.',
  'Configurable monitoring rules, clinician alerts, dashboards and alert acknowledgment.',
  'Patient reminders, monitoring adherence tracking and technical fault notification.',
  'Defined data interfaces to external electronic health record systems.',
]],

['h3', '2.4.3 Out of scope'],
['bul', [
  'Development or implantation of new pulmonary artery pressure sensors.',
  'Independent clinical diagnosis or autonomous prescribing and medication adjustment.',
  'Continuous emergency life support monitoring and ambulance/inpatient operations.',
  'Redesign of hospital-wide healthcare delivery systems.',
  'Monitoring unrelated medical conditions.',
]],

['p', '**Scope limitation.** The proposed HFRMS supplements rather than replaces clinician assessment, emergency response or established treatment plans.'],

['h2', '2.5 Stakeholders'],

['p', 'Ten stakeholder groups were identified. The list deliberately extends past the patient and the clinician, because several of the system\'s hardest requirements, particularly those governing security, interoperability and audit, originate with stakeholders who never touch the user interface.'],

['tbl', {cap: 'Table 2. HFRMS stakeholders and primary interests.',
  head: ['Stakeholder', 'Role / primary interest'], widths: [38, 62], boldFirst: true,
  rows: [
    ['Heart failure patients', 'Convenient, safe monitoring and timely feedback'],
    ['Family caregivers', 'Assist with device use and follow up when authorized'],
    ['Cardiologists / physicians', 'Accurate clinical trends to support treatment decisions'],
    ['Heart failure / RPM nurses', 'Timely alerts, manageable workflow and patient outreach'],
    ['Hospital and clinic administrators', 'Reliable operations, resource efficiency and quality outcomes'],
    ['Health IT / EHR personnel', 'Secure interfaces, interoperability and data integrity'],
    ['Device and software vendors', 'Hardware compatibility, maintenance and support'],
    ['Compliance and regulatory stakeholders', 'Patient privacy, security and regulatory conformity'],
    ['Payers', 'Appropriate program utilization and documented services'],
    ['Emergency / urgent care providers', 'Relevant clinical information during escalated care'],
  ]}],

['h2', '2.6 System boundaries'],

['p', 'The system of interest is comprised of provided monitoring devices, relevant patient-facing software, gateway and device interfaces, data handling, monitoring and alert functions, the clinician dashboard and audit and reporting capabilities. People, clinical organizations, telecommunications providers, external EHR platforms and regulators are external to this boundary.'],

['tbl', {cap: 'Table 3. HFRMS system boundary.',
  head: ['Inside the HFRMS boundary', 'Outside the HFRMS boundary'], widths: [50, 50],
  rows: [
    ['Program-provided monitoring devices', 'Patient and caregiver'],
    ['Device adapters and home gateway', 'Clinical personnel'],
    ['Monitoring application and platform', 'External EHR systems'],
    ['Clinical data storage and analytics', 'Public cellular / internet infrastructure'],
    ['Alert rules and notification subsystem', 'Vendor organizations and maintenance staff'],
    ['Clinician dashboard interface', 'Hospital and emergency care operations'],
    ['Monitoring reports and audit functions', 'Regulatory agencies and payer organizations'],
  ]}],

['p', 'The right-hand column is the more consequential of the two. Every entry in it represents something the program must *interface with but cannot control*, and each one becomes a source of requirements later: the public network drives the buffering and recovery requirements (OR20, OR21), the external EHR drives the integration requirements (OR11, OR23), and the regulatory column drives the security and audit requirements (OR8, OR22). Kossiakoff et al. (2020) describe this as the defining characteristic of a system of interest embedded in a larger environment, and it is why the interface requirements in this study receive the attention they do.'],

['h2', '2.7 Work breakdown structure'],

['p', 'The system was decomposed into a work breakdown structure at two levels of detail.'],

['fig', {file: 'fig_wbs_a.png', cap: 'Figure 3. HFRMS work breakdown structure, level 1.', w: 6.2}],

['p', 'At level 1 the system comprises six branches: 1.1 Physiological Monitoring, 1.2 Patient Interface, 1.3 Communications, 1.4 Data Management, 1.5 Clinical Monitoring, and 1.6 Integration and Security.'],

['fig', {file: 'fig_wbs_b.png', cap: 'Figure 4. HFRMS work breakdown structure and component decomposition.', w: 6.6}],

['p', 'Figure 4 carries the decomposition down to the component level and adds the programmatic branches under which the integration, test and risk work of Sprints 3 and 4 is organized.'],

['h2', '2.8 Systems thinking in the team\'s approach'],

['p', 'Senge (2006) argues that a group of capable individuals does not become a capable team by assignment, and that the discipline which makes the difference is the deliberate construction of a shared picture of the work. That was the practical problem Team Gold faced in week one. Seven engineers from different backgrounds each had a defensible reading of what "remote heart failure monitoring" meant, and those readings differed in ways that would have produced incompatible artifacts had they not been reconciled first.'],

['p', 'Three mechanisms were used, and each maps onto a Senge discipline. The first was a **shared vision** built by writing the problem statement, scope and boundary down as a team artifact before allocating any individual work, so that every subsequent deliverable could be checked against a common reference rather than against each author\'s private assumptions (Senge, 2006, ch. 10). The second was a **requirements freeze** at the end of Sprint 1, after which any change to the operational needs or requirements had to be announced to the whole team. This is a systems management control in Kossiakoff\'s terms, but its function on the team was to protect the shared vision from the quiet drift that occurs when individuals optimize their own sections. The third was **team learning** through weekly review (Senge, 2006, ch. 11): artifacts were due twenty-four hours before each meeting precisely so that reviewers read them as readers rather than as authors defending work in progress.'],

['p', 'The mechanisms were not uniformly successful, and it is more useful to say so than to claim otherwise. The scope decision on target population in Section 2.1 was left open past the requirements freeze. The system is named inconsistently across artifacts. Several traceability entries were written independently and did not converge. These are recorded in the team\'s integration register and are the ordinary cost of parallel work; the point of the integration role is that someone reads across the whole artifact set rather than any single part of it.'],

['pb'],

// ===========================================================================
// PART II — CONCEPT DEVELOPMENT
// ===========================================================================
['part', 'Part II — Concept Development'],

['h1', '3. Operational Needs and Requirements'],

['p', 'According to Kossiakoff, a needs analysis establishes why a new or improved system is warranted, while a requirements analysis turns that operational view into an explicit and quantifiable statement of what the system must accomplish (Kossiakoff et al., 2020).'],

['p', 'The mission of the proposed Remote Heart Failure Monitoring System (RHFMS) is to enable earlier identification of physiological deterioration in patients with chronic heart failure, supporting timely clinical intervention and reducing potentially avoidable hospitalizations.'],

['p', 'This section develops that mission in three steps. Operational scenarios establish how the system is used; operational needs state what stakeholders require of it; and operational requirements convert those needs into measurable obligations. Key performance parameters then identify the subset of requirements on which mission success depends.'],

['h2', '3.1 Operational scenarios'],

['p', 'Three operational scenarios were developed. Together they span the system\'s nominal behavior, its intended clinical value, and its most likely failure mode. Each one was written to be traceable: the capabilities it exercises reappear as needs in Section 3.2 and as requirements in Section 3.3, and they are the scenarios against which the test approach in Part III is validated.'],

['h3', '3.1.1 Scenario 1 — Routine home monitoring'],
['p', 'A patient with chronic heart failure is enrolled in a home monitoring program under an established clinical care plan. The patient obtains weight, blood pressure and SpO2 measurements according to a schedule established by the care team and completes a brief symptom report. Heart rate is recorded through the selected monitoring device.'],
['p', 'The collected data are securely transmitted through an approved communication gateway to the monitoring platform. The system associates the data with the patient, validates the records for completeness, and transfers the information into the electronic health record (EHR). The data will also be available through the data warehouse for longitudinal trend analysis and clinical review. The care team can access the patient\'s current and historical monitoring information to assess any changes in the physiological condition between traditional clinical encounters.'],
['p', 'This scenario demonstrates the system\'s ability to collect, transmit, validate, and integrate patient-generated data into existing clinical information systems, supporting ongoing monitoring between traditional clinical encounters.'],

['h3', '3.1.2 Scenario 2 — Physiological deterioration and clinical escalation'],
['p', 'Over several days, a patient with chronic heart failure exhibits a pattern of worsening physiological measurements and reports increasing shortness of breath. Based on established clinical protocols and configured monitoring thresholds, the monitoring system identifies that the available data meets the criteria for clinical review and notifies the responsible care team.'],
['p', 'The monitoring platform generates an alert and notifies the responsible clinical care team. A clinical provider reviews the measurements, reported symptoms and longitudinal trends to assess the patient\'s condition. The provider contacts the patient as appropriate and determines whether additional evaluation or a change in the care plan is warranted.'],
['p', 'Monitoring data is incorporated into the EHR where the notification, clinical review and subsequent disposition are documented. The system supports clinical decision-making but does not independently determine or initiate treatment.'],
['p', 'This scenario demonstrates the system\'s ability to identify adverse physiological findings, generate appropriate alerts, and integrate monitoring data and associated clinical documentation into existing clinical information systems.'],

['h3', '3.1.3 Scenario 3 — Connectivity interruption and recovery'],
['p', 'During home monitoring, the patient\'s cardiac monitoring device or gateway experiences a temporary loss of network connectivity. Measurements collected during the interruption are retained locally by the supported device or gateway and are identified as pending transmission. While connectivity remains unavailable, the monitoring platform will not receive the patient\'s expected measurements. The system identifies the absence of the scheduled data according to its established monitoring rules and distinguishes missing or delayed measurements from the valid physiological readings. When connectivity is restored, the system resumes transmission, reconciles received records, and identifies any unrecovered data gaps.'],
['p', 'The clinical team can distinguish missing measurements resulting from communication failures from measurements indicating physiological stability. Recovered data are integrated into the EHR and made available for clinical review, with the service interruption and any remaining data gaps appropriately documented. Recovery limits and performance thresholds will be established in the system requirements.'],
['p', 'This scenario demonstrates the system\'s ability to detect communication interruptions, preserve and recover monitoring data, distinguish missing data from valid physiological measurements, and maintain accurate information within the existing clinical information systems.'],

['p', 'Scenario 3 deserves particular emphasis. A monitoring system that silently reports nothing when a gateway fails is indistinguishable, from the clinician\'s side of the dashboard, from a monitoring system reporting a stable patient. The requirement to make that distinction visible, and the functional decomposition that implements it in Section 5.6, follow directly from this scenario.'],

['h2', '3.2 Operational needs'],

['p', 'Ten operational needs were derived from the scenarios and the stakeholder analysis. Each is stated from the perspective of the stakeholder who holds it.'],

['tbl', {cap: 'Table 4. HFRMS operational needs (ON1–ON10).',
  head: ['ID', 'Operational need'], widths: [9, 91], boldFirst: true,
  rows: [
    ['ON1', '**Manageable home monitoring.** Patients with chronic heart failure need a manageable means of collecting and reporting physiological measurements and symptoms in their home environment according to monitoring schedules established by their clinical care team in accordance with the care pathway.'],
    ['ON2', '**Longitudinal clinical visibility.** Clinical care teams need timely access to longitudinal physiological measurements and patient-reported symptoms to evaluate changes in the patient\'s condition between clinical encounters.'],
    ['ON3', '**Identification of physiological deterioration.** Clinical care teams need a means to identify potentially adverse physiological changes based on clinical protocols to support timely assessment and intervention.'],
    ['ON4', '**Minimizing patient friction and monitoring adherence.** Patients need a straightforward means of reporting symptoms, receiving monitoring reminders, and confirming successful submission of measurements. Care teams need visibility to monitor adherence.'],
    ['ON5', '**Clinical notification and escalation.** Clinical care teams need actionable notifications when monitoring information meets the established thresholds for clinical review, along with clear responsibility for acknowledgement, evaluation, and documentation of the resulting clinical disposition.'],
    ['ON6', '**Data accuracy and integrity.** Clinical care teams need confidence that monitoring information is accurate, correctly attributed to the patient, appropriately timestamped, complete, accompanied by required metadata, and distinguishable from invalid or duplicated observations.'],
    ['ON7', '**Secure information management.** Clinical care teams need confidence that the monitoring information is protected against unauthorized access and securely shared among authorized users and systems.'],
    ['ON8', '**Monitoring status and data completeness.** Clinical care teams need to distinguish valid patient measurements from incomplete, missing, or inaccurate records and identify conditions that disrupt monitoring.'],
    ['ON9', '**Continuity during communication disruption.** Patients and care teams need monitoring data collected during temporary communication disruptions to be preserved and to be made available following restoration of connectivity, with any unrecovered data gaps identified.'],
    ['ON10', '**Clinical information integration and longitudinal analysis.** Clinical care teams need monitoring data integrated into the patient\'s EHR to support clinical care and documentation. Authorized personnel need access to longitudinal monitoring data for analysis, reporting, and evaluation of patient adherence and program performance.'],
  ]}],

['h2', '3.3 Operational requirements'],

['p', 'These ten operational needs define the capabilities required to address the identified deficiencies. The next step is to translate each of these needs into an operational requirement, a specific, measurable "shall" statement that defines how the system must perform in the operating environment. Twenty-four operational requirements were developed against a planned minimum of twenty.'],

['tbl', {cap: 'Table 5. HFRMS operational requirements (OR1–OR24).',
  head: ['ID', 'Operational requirement'], widths: [9, 91], boldFirst: true,
  rows: [
    ['OR1', 'The system SHALL receive weight measurements from approved connected devices within 30 seconds under normal network conditions.'],
    ['OR2', 'The system SHALL receive noninvasive blood pressure measurements from approved connected devices within 30 seconds when network connection is available.'],
    ['OR3', 'The system SHALL receive noninvasive heart rate measurements from approved connected devices within 30 seconds when network connection is available.'],
    ['OR4', 'The system SHALL receive noninvasive SpO2 measurements from approved connected devices within 30 seconds when network connection is available.'],
    ['OR5', 'The system SHALL capture patient-reported symptoms through a defined patient interface, enabling 90% of representative HF patients to complete a symptom report in 2 minutes or less.'],
    ['OR6', 'The system SHALL associate each accepted measurement and symptom report with a unique enrolled patient identifier.'],
    ['OR7', 'The system SHALL record the originating device or interface and the acquisition timestamp for each received observation, with the acquisition timestamp accurate to within ±1 minute of a reference clock.'],
    ['OR8', 'The system SHALL transmit monitoring data through a mutually authenticated, TLS 1.2 or higher encrypted communication path.'],
    ['OR9', 'The system SHALL validate required fields and identify incomplete, duplicate, or invalid observations within 5 seconds of submission, prior to evaluation against escalation thresholds or display to the care team.'],
    ['OR10', 'The system SHALL maintain an accessible 30 days longitudinal history of transmitted measurements and symptom reports.'],
    ['OR11', 'The system SHALL transmit patient measurements to the EHR within 10 minutes of validation, with appropriate attribution to their specific record.'],
    ['OR12', 'The system SHALL provide authorized clinical users with a dashboard displaying longitudinal monitoring trends over 7–90 days.'],
    ['OR13', 'The system SHALL apply clinical review criteria derived from approved care protocols, with configuration changes taking effect within 10 minutes.'],
    ['OR14', 'The system SHALL generate a notification to the assigned clinical review queue within 5 minutes of validation when an observation meets the approved criteria.'],
    ['OR15', 'The system SHALL record the notification timestamp, clinical acknowledgement, review status, and disposition.'],
    ['OR16', 'The system SHALL provide patients with monitoring reminders within 1 minute of its scheduled time through the defined patient interface.'],
    ['OR17', 'The system SHALL provide patients with confirmation or status of submitted readings within 10 seconds of receipt through the defined patient interface.'],
    ['OR18', 'The system SHALL identify scheduled readings not received within 1 hour after the end of the configured monitoring interval, when a network connection is available.'],
    ['OR19', 'The system SHALL indicate device or gateway connectivity status and, each morning at 05:00 local time, report devices that have not checked in during the previous 24 hours.'],
    ['OR20', 'The system SHALL retain collected observations locally during a defined network interruption where the approved device or gateway with a buffering capacity of at least seven days of data.'],
    ['OR21', 'Within 1 hour of restoration of connectivity, the system SHALL transmit buffere observations, reconcile received records, and flag uncovered gaps.'],
    ['OR22', 'The system SHALL restrict access to authorized users and retain audit records of accessed clinical data for 10 years.'],
    ['OR23', 'The system SHALL transmit approved observations and monitoring status to the external EHR within 1 hour of receipt.'],
    ['OR24', 'The system SHALL make the last 10 years of approved monitoring data available to the enterprise data warehouse through a defined interface within 24 hours ofacceptance.'],
  ]}],

['h2', '3.4 Key performance parameters'],

['p', 'The operational requirements establish measurable expectations for the remote heart failure monitoring system. While all requirements contribute to the overall system functionality, certain performance characteristics are particularly critical to achieving the system\'s mission of identifying physiological deterioration, supporting timely clinical intervention, and maintaining reliable longitudinal monitoring.'],

['p', 'The proposed key performance parameters (KPPs) identify those mission-critical characteristics for which failure to meet minimum acceptable performance could materially compromise the system\'s operational effectiveness. Each KPP establishes a minimum acceptable threshold and a desired performance objective, and provides a basis for evaluating design alternatives, verifying system performance, and assessing operational effectiveness. The remaining operational requirements provide essential enabling capabilities that support these outcomes.'],

['tbl', {cap: 'Table 6. HFRMS key performance parameters (KPP1–KPP5).',
  head: ['KPP', 'Threshold / objective', 'Rationale', 'Traceability'],
  widths: [16, 27, 41, 16], boldFirst: true,
  rows: [
    ['KPP1\nClinical Data Availability',
     '≥95% of scheduled physiological measurements received, validated, and available for clinical review within established reporting intervals; objective ≥99%.',
     'Timely availability of measurements is essential for identifying changes in patient condition between clinical encounters. Delayed or missing information reduces the ability of clinical teams to recognize deterioration and respond appropriately.',
     'ON1, ON2;\nOR1–OR4, OR9'],
    ['KPP2\nClinical Alert Timeliness',
     '≥95% of qualifying observations generating notifications in the assigned clinical review queue within five minutes of validation; objective ≥99%.',
     'Timely notification enables clinical teams to evaluate potential physiological deterioration and initiate appropriate intervention.',
     'ON3, ON5;\nOR13–OR15'],
    ['KPP3\nData Accuracy and Integrity',
     '≥99% of accepted monitoring observations meeting all required criteria for patient attribution, timestamp accuracy, completeness, and metadata integrity; objective ≥99.9%.',
     'Reliable monitoring information is essential for accurate interpretation of patient trends and clinical decision-making. Validation processes must also correctly identify incomplete, invalid, and duplicate observations before clinical use.',
     'ON6, ON8;\nOR13–OR15'],
    ['KPP4\nConnectivity and Data Recovery',
     '≥99% of buffered observations successfully transmitted and reconciled within one hour following restoration of connectivity; objective ≥99.9%. The system shall support at least seven days of local buffering capacity.',
     'Reliable recovery of locally retained measurements supports continuity of longitudinal monitoring and minimizes permanent data loss during communication interruptions.',
     'ON8, ON9;\nOR19–OR21'],
    ['KPP5\nClinical Information Integration',
     '≥95% of validated physiological observations integrated into the correct patient EHR record within 10 minutes of validation and monitoring-status updates integrated within one hour of receipt; objective ≥99% meeting the respective intervals.',
     'Timely integration into the EHR ensures that monitoring information is available within established clinical workflows, supporting patient assessment, documentation, and continuity of care.',
     'ON10;\nOR11, OR23'],
  ]}],

['p', 'With needs, requirements and performance parameters established, the study turns from *what the system must achieve* to *how the system is organized to achieve it*. Sections 4 and 5 present the operational and functional architectures in turn, each balanced against the requirements developed here.'],

['pb'],
['h1', '4. System Concept and Operational Architecture'],

['h2', '4.1 System concept'],

['p', 'The Heart Failure Remote Monitoring System (HFRMS) is a home-based, multisensor monitoring capability supported by a centralized clinical monitoring platform. The system collects physiological measurements, including weight, blood pressure, heart rate, oxygen saturation (SpO2) and patient-reported symptoms. This information is securely transmitted through approved monitoring devices and communication interfaces to the monitoring platform, where it is validated, stored and analyzed to identify any changes in patient health over time.'],

['p', 'The system supports continuous care between traditional clinical visits by providing patients with scheduled monitoring reminders, confirmation of submitted readings and a way of reporting symptoms. In the event of a temporary communication interruption, supported devices and gateways retain collected measurements locally and transmit the information once connectivity is restored. The system also identifies missing readings, communication problems and unrecovered data gaps to support its monitoring reliability.'],

['p', 'Validated patient information is made available through a clinical dashboard that displays longitudinal trends and identifies measurements or reported symptoms meeting established clinical review criteria. When these criteria are met, the system generates notifications for the responsible clinical care team. Healthcare professionals review the information, acknowledge alerts, document clinical findings and determine whether additional patient contact, evaluation or changes to the care plan are needed.'],

['p', 'The HFRMS combines patient-facing monitoring devices, symptom-reporting interfaces, secure communications, data management, clinical dashboards and configurable alert functions. Existing approved devices and software products may be incorporated into the proposed design. The system supports clinical decision-making but does not independently diagnose patients, prescribe medications or initiate any treatments. Clinical responsibility remains with authorized healthcare professionals.'],

['fig', {file: 'fig_conops.png', cap: 'Figure 5. HFRMS concept of operations.', w: 6.4}],

['h2', '4.2 Operational architecture'],

['p', 'The operational architecture describes the system from the point of view of the people and organizations that operate it, before any allocation to hardware or software. It answers a narrower question than the context diagram: not *what crosses the boundary*, but *who exchanges what with whom, in order to deliver the care*.'],

['fig', {file: 'fig_oparch.png', cap: 'Figure 6. HFRMS high-level operational architecture.', w: 6.3}],

['p', 'Figure 6 shows two operational nodes inside the HFRMS boundary and one external node. The patient node is the home environment, where daily measurements are taken and symptoms are reported. The care team node is the clinical environment, where data is reviewed, patients are triaged, treatment is adjusted and findings are documented. The electronic health record system sits outside the boundary and participates in three of the five information exchanges, which is the architectural reason the EHR interface receives a dedicated requirement set rather than being treated as a downstream consumer.'],

['h2', '4.3 Operational interfaces and information support'],

['p', 'Five operational interfaces are present in Figure 6. Table 7 states each one explicitly, identifies the information carried across it, and traces it to the operational requirements that govern it. This table is the information-support view of the operational architecture, and it is the bridge between the operational architecture here and the functional architecture in Section 5: every interface below reappears as an external flow on the level 1 functional diagram.'],

['tbl', {cap: 'Table 7. HFRMS operational interfaces and information support.',
  head: ['ID', 'From', 'To', 'Information exchanged', 'Governing requirements'],
  widths: [7, 17, 17, 36, 23], boldFirst: true,
  rows: [
    ['OI1', 'Patient (home)', 'Care team', 'Weight, blood pressure, heart rate, SpO2, patient-reported symptoms', 'OR1–OR5, OR8'],
    ['OI2', 'Care team', 'Patient (home)', 'Care recommendations, monitoring reminders, submission confirmations', 'OR16, OR17'],
    ['OI3', 'Care team', 'EHR system', 'Signs, symptoms, care recommendations, clinical acknowledgement and disposition', 'OR11, OR15, OR23'],
    ['OI4', 'EHR system', 'Care team', 'Patient history, medications, longitudinal clinical trends', 'OR12'],
    ['OI5', 'EHR system', 'Patient (home)', 'Health record available to the patient', 'OR11, OR22'],
  ]}],

['p', 'Two properties of this interface set shape the engineering that follows. First, OI1 is the only interface that crosses the public network under patient control, which concentrates the availability and security risk in a single place and motivates the gateway trade study in Part III. Second, OI3 and OI4 form a bidirectional pair with the same external system but different latency obligations, one hour outbound against interactive inbound, which is why they are specified separately rather than as a single EHR interface.'],

['pb'],
['h1', '5. Functional Architecture'],

['p', 'The functional architecture states what the system does, independently of what performs it. Kossiakoff et al. (2020) emphasize that the top-level functional architecture should be implementation-free, so that the physical architecture developed in Part III is a genuine allocation decision rather than a restatement of an assumed design. Two levels of functional decomposition were developed: a level 1 architecture covering the whole system, and a level 2 decomposition of one top-level function.'],

['h2', '5.1 Level 1 functional architecture'],

['p', 'The HFRMS was decomposed into a Level 1 functional diagram, which includes the functions needed to gather, validate, organize, store, and display data as it moves through the system. The Level 1 functional diagram is shown in Figure 7. Each function was traced to the requirements developed in Section 3.3 using the requirements traceability matrix in Table 9.'],

['fig', {file: 'fig_func_l1.png', cap: 'Figure 7. HFRMS level 1 functional diagram.', w: 6.6}],

['tbl', {cap: 'Table 8. HFRMS level 1 functions.',
  head: ['ID', 'Function', 'ID', 'Function'], widths: [7, 43, 7, 43], boldFirst: true,
  rows: [
    ['F1', 'Activate Sensors', 'F8', 'Store Data'],
    ['F2', 'Verify Sensor Communications', 'F9', 'Generate Patient Identifier'],
    ['F3', 'Record Clinical Data', 'F10', 'Apply Review Criteria'],
    ['F4', 'Record Manual Symptoms', 'F11', 'Display Clinical Data'],
    ['F5', 'Compile Patient Data', 'F12', 'Receive Clinical Input'],
    ['F6', 'Display Patient Data', 'F13', 'Display System Data'],
    ['F7', 'Validate Data', '', ''],
  ]}],

['h2', '5.2 Control allocation'],

['p', 'Geography, regulations, clinical governance, and system configuration were also allocated to the Level 1 functional diagram according to the following rules:'],

['bul', [
  '**Geography:** applied to the transmitting side of interfaces between functions that are physically separated.',
  '**Infrastructure Regulations:** applied to the transmitting side of interfaces between functions that use regulated wireless, cellular, or terrestrial networks.',
  '**Privacy & Security Regulations:** applied to functions that represent external system inputs, outputs, or storage, and to functions that transmit over networks.',
  '**Clinical Governance:** applied to functions that involve human actions or staff workflow in a clinical context.',
  '**System Configuration:** applied to functions that are anticipated to be configured by non-clinical staff.',
]],

['p', 'Stating the allocation rules rather than the allocations themselves is what makes the architecture auditable. A reader can check any control arrow in Figure 7 against the rule that produced it, and the same rules were applied unchanged in the level 2 decomposition in Section 5.4.'],

['h2', '5.3 Level 1 functional interfaces and traceability'],

['p', 'The N-squared diagram records the information flows between the thirteen level 1 functions, together with the controls allocated to each and the external inputs and outputs the system presents at its boundary. Functions appear on the diagonal; a flow from a producing function to a consuming function appears in the row of the producer and the column of the consumer.'],

['tbl', {cap: 'Table 9. HFRMS level 1 functional flows (N-squared summary).',
  head: ['Producing function', 'Information flow', 'Consuming function'],
  widths: [33, 34, 33], boldFirst: true,
  rows: [
    ['External', 'Patient Interaction', 'F1 Activate Sensors'],
    ['External', 'Physiologic Data', 'F3 Record Clinical Data'],
    ['External', 'Patient-reported Data', 'F4 Record Manual Symptoms'],
    ['F1 Activate Sensors', 'Activated Sensor Array', 'F2 Verify Sensor Communications'],
    ['F2 Verify Sensor Communications', 'Verified Sensor Connection', 'F3 Record Clinical Data'],
    ['F3 Record Clinical Data', 'Encoded Sensor Data', 'F5 Compile Patient Data'],
    ['F4 Record Manual Symptoms', 'Encoded Symptom Data', 'F5 Compile Patient Data'],
    ['F5 Compile Patient Data', 'Repackaged Patient Data', 'F6 Display Patient Data'],
    ['F5 Compile Patient Data', 'Encoded Patient Data', 'F7 Validate Data'],
    ['F7 Validate Data', 'Encoded Validated Patient Data', 'F5 Compile Patient Data'],
    ['F7 Validate Data', 'Validated Patient Data', 'F8 Store Data'],
    ['F7 Validate Data', 'Encoded Clinical Data', 'F11 Display Clinical Data'],
    ['F7 Validate Data', 'Encoded System Data', 'F13 Display System Data'],
    ['F8 Store Data', 'Stored Patient Data', 'F7 Validate Data'],
    ['F8 Store Data', 'Patient Database Data', 'F9 Generate Patient Identifier'],
    ['F8 Store Data', 'Clinical Presentation Data', 'F10 Apply Review Criteria'],
    ['F9 Generate Patient Identifier', 'Patient Identifier Data', 'F8 Store Data'],
    ['F10 Apply Review Criteria', 'Criteria Match Data', 'F8 Store Data'],
    ['F11 Display Clinical Data', 'Repackaged Clinical Data', 'F12 Receive Clinical Input'],
    ['F12 Receive Clinical Input', 'Encoded Order Data', 'F7 Validate Data'],
    ['F6 Display Patient Data', 'Patient Notifications', 'External'],
    ['F7 Validate Data', 'Analytics Data', 'External'],
    ['F11 Display Clinical Data', 'Clinical Status', 'External'],
    ['F12 Receive Clinical Input', 'Clinical Team Interactions', 'External'],
    ['F13 Display System Data', 'System Status', 'External'],
  ]}],

['p', 'Each operational requirement was then allocated to the level 1 function that satisfies it. Table 10 is the requirements traceability matrix for the level 1 architecture.'],

['tbl', {cap: 'Table 10. HFRMS level 1 requirements traceability matrix.',
  head: ['Requirement', 'Allocated function', 'Requirement', 'Allocated function'],
  widths: [16, 34, 16, 34], boldFirst: true,
  rows: [
    ['OR1', 'F1, F2, F3', 'OR13', 'F11'],
    ['OR2', 'F1, F2, F3', 'OR14', 'F10'],
    ['OR3', 'F1, F2, F3', 'OR15', 'F12'],
    ['OR4', 'F1, F2, F3', 'OR16', 'F6'],
    ['OR5', 'F4', 'OR17', 'F6'],
    ['OR6', 'F5', 'OR18', 'F8'],
    ['OR7', 'F8', 'OR19', 'F2'],
    ['OR8', 'F7', 'OR20', 'F7'],
    ['OR9', 'F8', 'OR21', 'F7'],
    ['OR10', 'F9', 'OR22', 'F9'],
    ['OR11', 'F9', 'OR23', 'F9'],
    ['OR12', 'F10', 'OR24', 'F9'],
  ]}],

['h2', '5.4 Level 2 functional architecture: F7 Validate Data'],

['p', 'Function 7, Validate Data, was selected from the Level 1 functional diagram and decomposed into a Level 2 functional diagram, shown in Figure 8. The decomposition preserves every external interface that Function 7 presents to the rest of the HFRMS, so it can be substituted for Function 7 in the Level 1 diagram without altering any other function. Validate Data was chosen because it carries the largest share of the data integrity requirements and because every function downstream of it depends on its output.'],

['fig', {file: 'fig_func_l2.png', cap: 'Figure 8. HFRMS level 2 functional diagram — F7 Validate Data.', w: 6.6}],

['tbl', {cap: 'Table 11. F7 Validate Data — level 2 subfunctions.',
  head: ['ID', 'Subfunction', 'Purpose'], widths: [8, 30, 62], boldFirst: true,
  rows: [
    ['7.1', 'Parse and Check Completeness', 'Parse each received observation and confirm that all required fields are present, producing parsed observation data for downstream checks.'],
    ['7.2', 'Verify Patient Attribution', 'Confirm that each parsed observation resolves to a unique enrolled patient identifier, using the enrollment reference held in stored patient data.'],
    ['7.3', 'Verify Acquisition Metadata', 'Confirm that the originating device or interface and the acquisition timestamp are present and within the configured timestamp tolerance.'],
    ['7.4', 'Detect Duplicate Observations', 'Compare each attributed observation against stored patient data to identify repeat submissions of the same measurement.'],
    ['7.5', 'Classify Observation Validity', 'Classify each observation as valid, incomplete, duplicate or invalid against the configured valid measurement ranges.'],
    ['7.6', 'Reconcile Expected Readings', 'Compare observations actually received against the configured monitoring schedule to identify missing, delayed and unrecovered readings.'],
    ['7.7', 'Assemble Validation Result', 'Assemble the classified observations and monitoring gap findings into the validated outputs that F7 presents to the rest of the system.'],
  ]}],

['p', 'The control allocation rules established for the Level 1 diagram were applied unchanged. Infrastructure Regulations apply to 7.1, the only subfunction that sits at the boundary with the transmitted observation stream. Geography applies to 7.6, which reasons about devices physically separated from the monitoring platform. System Configuration applies to 7.3, 7.5 and 7.6, each governed by a parameter set maintained by non-clinical staff: the timestamp tolerance, the valid measurement ranges, and the monitoring interval. Privacy & Security Regulations are allocated to 7.2, 7.4 and 7.6, the subfunctions that resolve and compare patient-attributed records against stored patient data.'],

['p', 'Seven internal flows connect the subfunctions. Table 12 records them together with the external interfaces the decomposition inherits from Function 7 at Level 1.'],

['tbl', {cap: 'Table 12. F7 Validate Data — level 2 functional flows.',
  head: ['Producing subfunction', 'Information flow', 'Consuming subfunction'],
  widths: [33, 34, 33], boldFirst: true,
  rows: [
    ['External (F5 Compile Patient Data)', 'Encoded Patient Data', '7.1 Parse and Check Completeness'],
    ['External (F8 Store Data)', 'Stored Patient Data', '7.2 Verify Patient Attribution'],
    ['External (F8 Store Data)', 'Stored Patient Data', '7.4 Detect Duplicate Observations'],
    ['External (F8 Store Data)', 'Stored Patient Data', '7.6 Reconcile Expected Readings'],
    ['External (F12 Receive Clinical Input)', 'Encoded Order Data', '7.6 Reconcile Expected Readings'],
    ['7.1 Parse and Check Completeness', 'Parsed Observation Data', '7.2 Verify Patient Attribution'],
    ['7.2 Verify Patient Attribution', 'Attributed Observation Data', '7.3 Verify Acquisition Metadata'],
    ['7.2 Verify Patient Attribution', 'Attributed Observation Data', '7.4 Detect Duplicate Observations'],
    ['7.3 Verify Acquisition Metadata', 'Metadata Verified Data', '7.5 Classify Observation Validity'],
    ['7.4 Detect Duplicate Observations', 'Duplicate Finding Data', '7.5 Classify Observation Validity'],
    ['7.5 Classify Observation Validity', 'Classified Observation Data', '7.7 Assemble Validation Result'],
    ['7.6 Reconcile Expected Readings', 'Monitoring Gap Data', '7.7 Assemble Validation Result'],
    ['7.7 Assemble Validation Result', 'Validated Patient Data', 'External (F8 Store Data)'],
    ['7.7 Assemble Validation Result', 'Encoded Validated Patient Data', 'External (F5 Compile Patient Data)'],
    ['7.7 Assemble Validation Result', 'Encoded Clinical Data', 'External (F11 Display Clinical Data)'],
    ['7.7 Assemble Validation Result', 'Encoded System Data', 'External (F13 Display System Data)'],
    ['7.7 Assemble Validation Result', 'Analytics Data', 'External (system boundary)'],
  ]}],

['p', 'Each subfunction was traced to the operational requirements and key performance parameters it satisfies. OR9 is distributed across four subfunctions because it names three distinct conditions, incomplete, duplicate and invalid, and requires each to be identified before evaluation or display. KPP3 is carried by the five subfunctions that establish accuracy and integrity, and KPP4 by the two that recover and reconcile monitoring data.'],

['tbl', {cap: 'Table 13. F7 Validate Data — level 2 requirements traceability matrix.',
  head: ['', '7.1', '7.2', '7.3', '7.4', '7.5', '7.6', '7.7'],
  widths: [16, 12, 12, 12, 12, 12, 12, 12], boldFirst: true, center: true,
  rows: [
    ['OR6',  '', '✓', '', '', '', '', ''],
    ['OR7',  '', '', '✓', '', '', '', ''],
    ['OR9',  '✓', '', '', '✓', '✓', '', '✓'],
    ['OR18', '', '', '', '', '', '✓', ''],
    ['OR19', '', '', '', '', '', '✓', '✓'],
    ['OR21', '', '', '', '', '', '✓', '✓'],
    ['KPP1', '', '', '', '', '✓', '', '✓'],
    ['KPP3', '✓', '✓', '✓', '✓', '✓', '', ''],
    ['KPP4', '', '', '', '', '', '✓', '✓'],
  ]}],

['h2', '5.5 From functional to physical'],

['p', 'The functional architecture is now complete to two levels and balanced against the operational requirements. It states what the system must do and how its functions depend on one another, but it deliberately says nothing about what performs each function. That allocation is the subject of Part III, which develops the physical architecture at two levels, conducts formal trade studies for two key components, and carries the resulting design through integration, test and risk analysis.'],

['p', 'Two functional results drive that transition in particular. First, F7 Validate Data concentrates the data integrity obligations, so the physical elements allocated to it inherit KPP3 and must be verifiable against it. Second, interface OI1 and functions F1 through F3 depend on a home gateway that is outside the team\'s control to design but inside the system boundary to select, which is why the gateway is the subject of the first trade study.'],

['pb'],

// ===========================================================================
// HANDOFF
// ===========================================================================
['part', 'Parts III–V — Engineering Development, Post-Development, and Systems Coda'],

['owner', 'Sections 6 through 16 are integrated from the team\'s Sprint 3 and Sprint 4 artifacts by Yuhao Hu. The headings below establish the agreed structure, continue the numbering of this document, and continue the figure and table numbering from Figure 8 and Table 13. Section 9 and sections 13 through 15 carry content the team has identified as not yet drafted.'],

['h1', '6. Physical Architecture'],
['owner', 'Source: 3.1.1 Physical Architecture (Caitlin) and 3.1.2 Physical Architecture (Mai). Level 1 subsystems and the level 2 decomposition, with interfaces and information support.'],

['h1', '7. Trade Studies'],
['owner', 'Source: 1.7 trade study component selection (Rebecca), 3.2.1 Cellular Gateway Trade Study (Will), 3.2.2 Home Data Collection Device Trade Study (Yuhao). Note: item 1.7 is a Sprint 1 artifact that belongs in this section; ownership of its narrative is to be confirmed.'],

['h1', '8. Design Risk and Mitigation'],
['owner', 'Source: 4.3 Design risk with mitigation plan (Yuhao).'],

['h1', '9. Engineering Development Approach'],
['owner', 'Not yet drafted. Covers advanced development and the interface, software and design requirements that follow from the architectures in Sections 5 and 6.'],

['h1', '10. Integration Approach'],
['owner', 'Source: 4.1 Integration Approach (Elisa).'],

['h1', '11. Test and Evaluation Approach'],
['owner', 'Source: 4.2 Testing Approach (Mai).'],

['h1', '12. Integration and Test Risk'],
['owner', 'Source: 4.4 Integration Risk and Mitigation Plan (Caitlin), 4.5 Testing Risk and Mitigation (Mai).'],

['h1', '13. Operational Transition and Production'],
['owner', 'Source: 4.7 Operational Transition Plan (Will). Production rollout plan not yet drafted.'],

['h1', '14. Operations and Support'],
['owner', 'Support and maintenance plan not yet drafted.'],

['h1', '15. Operations Risk'],
['owner', 'Source: 4.6 Operations risk with mitigation plan (Yuhao).'],

['h1', '16. System Impacts and Summary'],
['owner', 'Source: 4.8 System Impacts and Project Summary (Rebecca). This section closes the report and is where Senge\'s forward-looking perspective (ch. 17) is to be integrated with the Kossiakoff lifecycle framework.'],

['pb'],

// ===========================================================================
['h1', 'References'],
['refs', [
  'Dimitri, N., Isaac, T., Gold, J., Lipsitz, S. R., Mehrotra, A., & Mehrotra, A. (2021). The economic burden of heart failure in the United States. *Journal of Cardiac Failure*, 27(1), 1–10.',
  'Kossiakoff, A., Seymour, S. J., Flanigan, D. A., & Biemer, S. M. (2020). *Systems engineering principles and practice* (3rd ed.). Wiley.',
  'Margosian, E., Kulkarni, M., Nallamothu, B. K., & Sales, A. E. (2025). Six-month outcomes of a remote patient monitoring program for hypertension and congestive heart failure. University of Michigan.',
  'Montoya, M. (2026). *Baseline and operational needs requirements* [Course lecture slides]. Johns Hopkins University.',
  'Senge, P. M. (2006). *The fifth discipline: The art and practice of the learning organization* (Rev. ed.). Doubleday.',
  'Tenovi. (2026). *How heart failure remote monitoring reduces hospital readmissions and inpatient services.* https://www.tenovi.com/heart-failure-remote-monitoring/',
]],

['owner', 'Reference list covers Sections 1 through 5. Entries from Sections 6 through 16 are to be merged here and re-alphabetized at final compile. The Dimitri et al. (2021) and Margosian et al. (2025) entries are reconstructed from in-text citations in the source artifacts and must be verified against the originals before submission.'],

];

module.exports = { TITLE, SUBTITLE, COURSE, TEAM, MEMBERS, blocks };
