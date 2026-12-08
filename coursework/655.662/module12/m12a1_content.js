module.exports = {
  sub: 'Module 12 | M12A1: Problem Set 22.1',
  title: 'Problem 22.1 — External Entities, Their Concerns, and the Context of PD-RPM',
  blocks: [

['p', 'Problem 22.1 poses a security system protecting a building and asks which external entities and ' +
  'concerns would affect it, with a context diagram used to assist development. Directed at the remote ' +
  'care system, the question becomes the sharper one, because **the system ' +
  'of interest is small and its environment is large**. The Peritoneal Dialysis Remote Patient Monitoring ' +
  'System (PD-RPM) owns the sensing, trending, alerting and ' +
  'escalation logic and the interfaces around it. It does not own the cycler, the network, the record ' +
  'system, the clinical decision, the supply chain or the home. Twelve external entities sit on the ' +
  'boundary, and the program holds a contract with only four of them.'],

['fig', { file: 'm12a1_figure.png', w: 6.6,
  cap: 'Figure 1. PD-RPM context diagram. Solid arrows are flows that cross the boundary; dashed arrows are controls imposed on the system. Interface identifiers IR-1 to IR-5 are carried forward from the interface register.' }],

['p', 'The diagram is arranged by the kind of relationship rather than by geography. The **left column** is ' +
  'the home segment, where PD-RPM receives data and energy it did not generate. The **right column** is the ' +
  'clinical and enterprise segment, where it delivers findings into a workflow it does not direct. The ' +
  '**top row** imposes constraints and receives nothing in return. The **bottom row** supplies transport, ' +
  'firmware and consumables on calendars the program does not set.'],

['h2', 'The twelve external entities and the concerns they create'],

['table', { widths: [19, 34, 47], boldFirst: true,
  head: ['External entity', 'What crosses the boundary', 'Principal concerns it creates'],
  rows: [
  ['Patient and caregiver', 'Symptom and weight entries in; reminders and submission status out',
   'Usability first. An entry burden the patient abandons produces silence, and silence is indistinguishable from stability unless the system says otherwise. Consent and training are preconditions, not features.'],
  ['PD Cycler (CY-1)', 'Complete treatment record per session (IR-1)',
   'Interoperability with a separately regulated Class II device the program may not modify. Firmware revisions can alter the record schema, and the only available remedy is tolerance on our side.'],
  ['Household mains supply', '120 VAC, 60 Hz, with ride-through (IR-5)',
   'Reliability from an unmetered supply in a residence. A domestic outage and a non-adherent patient look identical upstream unless the gateway reports the difference.'],
  ['Home dialysis care team', 'Alerts and trends out; acknowledgement and disposition back',
   'Clinical authority sits outside the boundary, so the system must inform and never prescribe. Alert precision governs whether the team keeps using it at all.'],
  ['Clinician workstation (CS-1)', 'Rendered triage queue (IR-4)',
   'Usability and responsiveness on hardware, browsers and network the health system controls. Performance must be specified against the worst of that estate, not the best.'],
  ['Electronic health record (EH-1)', 'HL7 v2.5.1 ADT and ORU, FHIR R4 (IR-3)',
   'Interoperability and compliance together. The EHR release calendar and the security review that precedes it gate this interface independently of our schedule.'],
  ['Regulators (FDA, OCR)', 'Device clearance pathway; HIPAA obligations',
   'Compliance that reaches back into design. The software safety classification and every protected-health-information handling rule are set here, before requirements are written.'],
  ['Health system IT and security', 'Security review, identity and access management',
   'Cybersecurity and schedule. The review gates production data rather than the build, so a finished system can sit idle waiting on a queue no engineering effort shortens.'],
  ['Payer and CMS', 'Billing and quality reporting rules',
   'Compliance and program viability. Reimbursement conditions determine what must be produced, retained and evidenced, which becomes a data-retention requirement.'],
  ['LTE-M carrier network (CN-1)', 'Store-and-forward transport (IR-2)',
   'Reliability and cybersecurity on a public network the program does not control, whose coverage varies by street address and whose provisioning changes arrive unannounced.'],
  ['Cycler manufacturer', 'Firmware revisions; interface changes',
   'Interoperability and configuration control. Changes arrive on the vendor calendar, so notification has to be a contractual obligation rather than a courtesy.'],
  ['Supplies vendor', 'Consumable order and delivery status',
   'Reliability of the whole care pathway. A correct, timely alert accomplishes nothing if the supplies that answer it do not follow.'],
]}],

['h2', 'The same concerns, grouped, and what each forces into the design'],

['table', { widths: [15, 34, 51], boldFirst: true,
  head: ['Concern', 'Where it originates', 'What it forces into PD-RPM'],
  rows: [
  ['Interoperability', 'CY-1, EH-1, cycler manufacturer',
   'Interface agreements carrying notification obligations; schema-tolerant parsing that logs a named rejection reason instead of discarding silently; an installed-base register under configuration control.'],
  ['Cybersecurity', 'CN-1, EH-1, health system IT, patient entries',
   'TLS 1.3 with mutual certificate authentication on IR-3, encrypted non-volatile buffering on IR-2, role-based access on the triage queue, and an audit record of every clinical data access.'],
  ['Compliance', 'FDA, OCR, payer and CMS',
   'A software safety classification fixed before design, PHI handling rules that constrain test data as well as production, and retention periods set by reporting obligations rather than by engineering preference.'],
  ['Reliability', 'Mains supply, CN-1, supplies vendor',
   'Twenty-four hours of battery ride-through, not fewer than 500 records or 72 hours of buffering, and an explicit device-silent status that is reported as a distinct condition from patient-stable.'],
  ['Usability', 'Patient and caregiver, care team, CS-1',
   'A bounded daily entry burden, alert precision specified to protect finite triage capacity, and a triage queue rendered within three seconds at the 95th percentile for a panel of 150 patients.'],
]}],

['h2', 'Why this diagram is also the security artifact'],

['p', 'Every arrow in Figure 1 is a boundary crossing, and a boundary crossing is where a system is ' +
  'attacked. The JHU security material treats **interface analysis** as the first of the six security ' +
  'concerns for exactly this reason: the context diagram enumerates the attack surface before any design ' +
  'exists to defend. Read that way, Figure 1 states the exposure plainly. IR-2 crosses a public carrier ' +
  'network and is the confidentiality and availability risk. IR-1 crosses to a device whose firmware the ' +
  'program cannot control and is the integrity risk. IR-3 reaches the record of truth and is the ' +
  'consequence multiplier, since a fault propagated there outlives the monitoring episode. The patient ' +
  'interface and the triage queue are the credential and information-access surfaces. The household ' +
  'supply is the availability surface that no amount of cryptography addresses.'],

['h2', 'Influence on development'],

['p', 'Kossiakoff places context analysis before requirements analysis because the environment determines ' +
  'what the system must do, and Figure 1 shows why that ordering is not merely procedural here. The five ' +
  'interface requirements in the PD-RPM register were each derived from one of these crossings, not ' +
  'invented. More importantly, **eight of the twelve entities have no contractual relationship with the ' +
  'program at all**. Against those, engineering has no leverage, and the work shifts from building to ' +
  'agreement-making, tolerance and instrumentation: an interface agreement where one can be obtained, ' +
  'graceful degradation where one cannot, and a reported status for every external dependency so that an ' +
  'external failure is never mistaken for a clinical finding. That last obligation is the strongest ' +
  'design consequence of this diagram, and the reason PD-RPM reports device silence as an event.'],

]};
