module.exports = {
  sub: 'Module 11 | M11A2: Problem Set 19.2',
  title: 'Problem 19.2 — Why Interface Problems Resist Diagnosis, and What Contains Them',
  blocks: [
['p', 'Problem 19.2 asks why interface problems are particularly hard to find and fix, and what can be ' +
  'done to limit their effect. For PD-RPM the answer begins with a structural fact: the system has ' +
  'seventeen interfaces and **three of them cross the system boundary**, to the cycler manufacturer, the ' +
  'carrier and the health system. An interface fault is therefore often a fault that no single party can ' +
  'see all of.'],

['h2', 'Part 1 — Six reasons interface faults resist diagnosis'],
['table', { widths: [24, 76], boldFirst: true,
  head: ['Reason', 'How it shows up in a remote care system'],
  rows: [
  ['The fault lives between owners', 'Each party holds half the evidence and neither half contains the failure. The Module 6 review found exactly this: the carrier reported no outage, firmware reported no faults, nursing reported no complaints. All three were telling the truth.'],
  ['Both sides can be individually correct', 'Conformance is judged against each party’s own reading of the interface definition. When the definition is ambiguous, two conforming implementations still do not interoperate, and no amount of testing either side alone will reveal it.'],
  ['Failures are intermittent and conditional', 'Interface faults depend on timing, load, signal strength and environment. A gateway that works on the bench fails in a basement at 21:00 on a Sunday. Anything that cannot be reproduced on demand cannot be bisected.'],
  ['Observability is thinnest exactly at boundaries', 'Each party’s logs stop at its own edge, with its own clock and its own identifiers. Nobody holds a single timeline of one transaction crossing three organizations.'],
  ['The far side changes without notice', 'An external counterparty can revise its side unilaterally. A cycler firmware update that alters the record schema, or an EHR upgrade that changes acknowledgment semantics, breaks a verified interface while every unit still passes its own tests.'],
  ['Diagnosis crosses incentives, not just systems', 'Once more than one organization is involved, each party’s first task is to establish that the fault is not theirs. Defensive routines are predictable and they consume the time in which the fault could have been found.'],
]}],
['p', 'The compounding effect matters more than any single reason. A fault that is intermittent, ' +
  'invisible from either side alone, and owned by nobody will usually be **closed as instrumentation ' +
  'noise** rather than solved — which is how a real failure survives in the field.'],

['h2', 'Part 2 — Measures that minimize the impact'],
['table', { widths: [26, 34, 40], boldFirst: true,
  head: ['Measure', 'What it does', 'Applied to PD-RPM'],
  rows: [
  ['Interface requirements that are individually testable',
   'Removes the ambiguity that lets two conforming sides disagree.',
   'IR-1 to IR-5 name the elements joined, the class of interface, what crosses it, and a numeric criterion, so conformance is a measurement rather than an opinion.'],
  ['Controlled interface definitions with notification obligations',
   'Makes unilateral change visible instead of silent.',
   'An Interface Agreement with the cycler manufacturer, a carrier service agreement for the private APN, and an Interface Control Document with the health system, each versioned and each obliging notice of change.'],
  ['N-squared analysis before integration',
   'Forces completeness, so no interaction is left undefined and therefore untested.',
   'Every one of the seventeen interfaces appears in the matrix with a named item crossing it, which is what makes an omission visible on paper rather than in the field.'],
  ['Surrogates and early integration testing',
   'Exercises an interface before the real counterparty is available, so faults surface while there is still schedule to absorb them.',
   'A cycler simulator at stage S2 and the EHR vendor conformance sandbox at S7, both opened before the live counterparty is reachable.'],
  ['Fault injection at the boundary',
   'Converts an intermittent, conditional fault into a reproducible test.',
   'Scenario B of the test approach removes mains power for eight hours on three consecutive nights and reconciles every buffered record, turning the Module 6 failure into a repeatable procedure.'],
  ['Designed-in observability and a shared evidence log',
   'Gives the parties one timeline instead of three, and removes ownership of the facts.',
   'A correlation identifier carried end to end, reconciliation counts at the Edge Gateway, a diagnostic port on HG-1, and a shared timestamped log that all three parties write to.'],
  ['Alerting on the absence of data',
   'Detects the one failure class that produces no error anywhere.',
   'A device-silent alert within two hours of a missed scheduled session, so the care team learns of a gap from the system rather than from the patient.'],
  ['Graceful degradation and redundancy',
   'Reduces the consequence of a fault while it is still undiagnosed.',
   'IR-2 store-and-forward holds seventy-two hours of records and IR-5 provides twenty-four hours of ride-through, so an interface outage costs latency rather than data.'],
  ['Configuration management of interface versions',
   'Lets a failure be attributed to a change rather than re-debugged from scratch.',
   'Interface definitions, firmware images and the installed-base register are all under control, so the question becomes which version changed, not what is wrong.'],
]}],

['h2', 'Why this set and not more testing'],
['p', 'The measures divide into three kinds, and a program that uses only one kind stays exposed. ' +
  '**Specification measures** — testable requirements, controlled definitions, the N-squared matrix — ' +
  'prevent the ambiguity that creates interface faults. **Detection measures** — surrogates, fault ' +
  'injection, shared observability, absence alerting — shorten the time between a fault occurring and ' +
  'being understood. **Containment measures** — buffering, ride-through, configuration control — ' +
  'limit what the fault costs while it is still open.'],
['p', 'More testing on either side alone buys very little here, because the defining property of these ' +
  'faults is that **each side passes its own tests**. What actually helps is making the space between ' +
  'the parties observable, and agreeing in advance who must tell whom when their side changes.'],
]};
