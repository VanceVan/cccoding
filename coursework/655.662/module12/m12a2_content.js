module.exports = {
  sub: 'Module 12 | M12A2: Problem Set 22.3',
  title: 'Problem 22.3 — The Most Critical Security Type for PD-RPM, and Why It Must Be Settled First',
  blocks: [

['p', 'Problem 22.3 asks which type of security matters most for the system, and why it is critical during ' +
  'initial development. For the Peritoneal Dialysis Remote Patient Monitoring System (PD-RPM) the answer ' +
  'is **integrity of the clinical data path** — the assurance that every observation presented to a ' +
  'clinician is the observation the patient actually produced, attributed to the right patient, at the ' +
  'right time, unaltered between the cycler and the dashboard.'],

['p', 'This is not the reflexive answer. Confidentiality is what "security" normally summons in healthcare. ' +
  'The argument below is that confidentiality is the more *visible* risk and integrity the more *critical* ' +
  'one, and that the distinction matters most while the architecture is still being fixed.'],

['h2', 'Why integrity, and not confidentiality or availability'],

['p', 'PD-RPM produces exactly one thing of value: a clinical inference that a home dialysis patient may be ' +
  'developing peritonitis or losing ultrafiltration capacity. It holds no clinical authority of its own; ' +
  'the nephrologist decides. The system is therefore a **decision-support path**, and the only property ' +
  'that makes a decision-support path safe is that what comes out the far end is faithful to what went in. ' +
  'Compare the three classical properties against that purpose.'],

['table', { widths: [15, 29, 28, 28], boldFirst: true,
  head: ['Property', 'What a failure looks like in PD-RPM', 'Who is harmed, and how far', 'Can it be added later?'],
  rows: [
  ['**Integrity**', 'A treatment record is altered, truncated, duplicated, or bound to the wrong patient identifier. Net ultrafiltration reads normal when it is falling.',
   'The patient, directly. The nephrologist acts on a false picture, and the error propagates into the EHR over IR-3, where it outlives the monitoring episode and informs later care.',
   '**No.** Provenance is structural. It lives in how records are identified, bound, buffered and reconciled across IR-1, IR-2 and IR-3.'],
  ['Confidentiality', 'Protected health information is disclosed to an unauthorized party.',
   'The patient, seriously, through privacy harm and a reportable breach. The clinical decision itself remains correct.',
   'Largely yes. Encryption in transit and at rest, role-based access and audit are layers that can be strengthened over an existing architecture.'],
  ['Availability', 'The monitoring path stops carrying data.',
   'The patient, but bounded: PD-RPM already reports device silence as an event in its own right, and scheduled clinic contact remains the fallback.',
   'Partly. Buffering depth and ride-through are design parameters that can be tuned after the fact.'],
]}],

['p', 'The decisive column is the last one. A confidentiality failure is severe, reportable and recoverable; ' +
  'an availability failure is visible and already has a designed response. **An integrity failure is silent ' +
  'by construction.** A corrupted record that is still well-formed looks exactly like a reassuring result, ' +
  'and the system will deliver it inside the fifteen-minute alert latency the program committed to.'],

['h2', 'Where PD-RPM is exposed'],

['p', 'Three boundary crossings carry the integrity risk, and the far side of each lies outside the ' +
  'program\'s control.'],

['table', { widths: [13, 44, 43], boldFirst: true,
  head: ['Interface', 'The integrity exposure', 'What the design must therefore carry'],
  rows: [
  ['IR-1', 'The PD cycler is a separately regulated Class II device the program may not modify. Firmware revisions can change the treatment-record schema without notice, and a silently mis-parsed field is indistinguishable from a real measurement.',
   'Schema validation with a named rejection reason rather than a default value, a per-session checksum, and an installed-base register recording which firmware revision is in which home.'],
  ['IR-2', 'Records are buffered in the home for up to 72 hours and carried over a public LTE-M network the program does not control. Buffered data is at rest in an unattended residence and in flight across infrastructure with its own provisioning changes.',
   'Authenticated, integrity-protected transport rather than encryption alone; ordered reconciliation on reconnection; and an explicit account of records expected against records received.'],
  ['IR-3', 'The EHR is the record of truth. Anything written there is consumed by clinicians who never see PD-RPM and cannot judge its confidence.',
   'Mutual certificate authentication on TLS 1.3, patient identity bound at the source rather than matched downstream, and no write that cannot state its provenance.'],
]}],

['h2', 'Why it must be settled during initial development'],

['p', 'Three arguments converge, and together they are the systems engineering case rather than the ' +
  'technical one.'],

['p', '**First, the course places it there explicitly.** System engineering security is taught as eight ' +
  'activities spanning the whole lifecycle — requirements, design, integration, testing, supply chain, ' +
  'operations, maintenance, disposal — and **Security Requirements sits in Concept Development**, before ' +
  'any design exists. Security is treated as a quality the architecture carries, not a subsystem added to ' +
  'it.'],

['p', '**Second, Kossiakoff\'s cost structure makes it irreversible in practice.** Concept development ' +
  'commits the overwhelming majority of lifecycle cost while spending very little of it, because it fixes ' +
  'the architecture. Integrity is an architectural property: it is decided by whether each observation ' +
  'carries an identity, a timestamp and a provenance chain from the moment it is acquired. A program that ' +
  'defers that decision is not deferring a feature. It is choosing a record format, a buffering scheme and ' +
  'an interface contract that cannot later be made to carry what was never put in them, across three ' +
  'interfaces governed by agreements with parties outside the boundary.'],

['p', '**Third, it is the property the regulators actually test.** The HIPAA Security Rule carries a ' +
  'distinct integrity standard alongside confidentiality, requiring that electronic protected health ' +
  'information not be improperly altered or destroyed. For software in a medical context, the safety ' +
  'classification that drives the entire verification burden is assigned on the basis of what harm a ' +
  'software failure could cause — and the harm PD-RPM can cause is a wrong clinical picture, which is an ' +
  'integrity failure by definition. That classification is made before detailed design, so the evidence ' +
  'obligations it creates must be designed for from the start.'],

['h2', 'A concrete failure, end to end'],

['p', 'The abstraction is worth grounding. Suppose the cycler manufacturer issues a firmware revision that ' +
  'reorders two fields in the treatment record and reports net ultrafiltration in different units. Nothing ' +
  'is broken: the device is correct, the revision is documented in release notes the program never ' +
  'receives, and the record is still well-formed. The gateway parses positionally, as a parser written ' +
  'against one revision does. Net ultrafiltration now reads as a comfortable positive number for a patient ' +
  'whose actual ultrafiltration is falling.'],

['p', 'What follows is the part that matters. No alert fires, because the trend looks stable. The ' +
  'fifteen-minute alert latency is met perfectly, on data that is wrong. The values cross IR-3 into the ' +
  'EHR, where a clinician who has never heard of PD-RPM reads them at the next clinic visit as the ' +
  'patient\'s objective record. The patient is losing membrane function and the entire monitoring ' +
  'apparatus is reporting that they are well. **A confidentiality control would not have touched this. ' +
  'An availability control would have reported the system as fully healthy, because it was.**'],

['p', 'Each obligation below breaks the chain at a different point — schema validation rejects the layout, ' +
  'the installed-base register flags the unrecognized revision, provenance records which revision ' +
  'produced the value — and any one turns a silent clinical failure into a visible engineering one.'],

['h2', 'Proving it'],

['p', 'Integrity requirements are verified differently from most requirements, and this is the second ' +
  'reason they cannot wait. Most verification demonstrates that the system **does** something: renders a ' +
  'queue in three seconds, delivers a summary within fifteen minutes. Integrity verification mostly ' +
  'demonstrates that the system **refuses** to do something — accepts no record it cannot attribute, ' +
  'substitutes no default for a missing field, writes nothing it cannot account for. Those are negative ' +
  'tests, and a negative test can only be written against a requirement that named the rejection behavior ' +
  'in the first place.'],

['p', 'In practice that means fault injection against IR-1 with malformed and revised schemas, a flagged ' +
  'synthetic patient identity driven through every real element of the path, and a standing reconciliation ' +
  'audit. None of it is expensive, and all of it depends on decisions taken while the requirements ' +
  'baseline is still open.'],

['h2', 'What this commits the program to'],

['p', 'Naming integrity as the critical security type is only useful if it changes the work. For PD-RPM it ' +
  'produces four obligations belonging in the requirements baseline rather than a later security ' +
  'review: every accepted observation carries a unique enrolled patient identifier and an acquisition ' +
  'timestamp bound at the point of acquisition; every interface validates structure and rejects with a ' +
  'named reason rather than substituting a default; every transmission is authenticated at both ends, not ' +
  'merely encrypted; and the system reconciles expected against received records so that a gap is reported ' +
  'as a gap. The last is the one most often omitted, and the one that stops a quiet absence of data being ' +
  'read as a reassuring presence of health.'],

['p', 'Confidentiality and availability still have to be engineered, and the trustworthiness framing in the ' +
  'course material is deliberate in holding privacy, reliability, resilience, safety and security together ' +
  'as one property. But of the three classical security types, integrity is the one PD-RPM cannot buy back ' +
  'later, the one whose failure reaches the patient through the clinician, and therefore the one the ' +
  'architecture has to be built around first.'],

]};
