module.exports = {
  sub: 'Module 11 | M11A1: Problem Set 19.1',
  title: 'Problem 19.1 — Four Problems in Installing and Testing PD-RPM in the Field',
  blocks: [
['p', 'Problem 19.1 asks what can go wrong when a system is installed and tested in its operational ' +
  'environment. PD-RPM makes the question unusually sharp, because **the operational site is not a site**. ' +
  'It is twenty or more private homes that the program does not own, cannot schedule, and cannot survey ' +
  'in advance, reached through a carrier it does not control and feeding a health system it does not run. ' +
  'Four problems follow from that, and all four are transition problems rather than design problems: the ' +
  'system is finished and still cannot be put into service.'],

['h2', 'Problem 1 — Coordinating vendors nobody has authority over'],
['table', { widths: [22, 78], boldFirst: true, head: ['', ''],
  rows: [
  ['What it is', 'Installation requires the cycler manufacturer, the LTE-M carrier, the health system’s IT group, the home-health agency performing the install, and the program itself to act in sequence. Four of those five sit outside the PD-RPM boundary fixed in M2A2.'],
  ['Why it bites here', 'On a conventional installation the prime contractor can direct the subcontractors. Here no party can schedule another, and each has its own change calendar. The critical path runs through organizations that do not share one.'],
  ['Concrete example', 'A gateway install week collides with a carrier-side APN provisioning change. The gateways are installed, powered and physically correct, and not one of them can reach the monitoring platform. Nothing is broken; two schedules simply were not reconciled.'],
  ['What reduces it', 'Treat the external schedule as a requirement, not a courtesy: a notification obligation written into the interface agreement with the carrier and the cycler manufacturer, a single integrated installation calendar, and an installation sequence that does not assume any external party will hold a date.'],
]}],

['h2', 'Problem 2 — Compatibility that only exists at the site'],
['table', { widths: [22, 78], boldFirst: true, head: ['', ''],
  rows: [
  ['What it is', 'Equipment compatibility is proven in a lab against one configuration. The installed base is heterogeneous: cyclers on several firmware revisions, blood-pressure monitors and scales from different production lots, home routers of unknown age, and cellular coverage that varies by address.'],
  ['Why it bites here', 'The variation is in the patient’s home, so it cannot be inventoried before installation. The program discovers its own installed base one visit at a time.'],
  ['Concrete example', 'Cyclers in the field turn out to carry three firmware revisions, and two of them emit a record schema slightly different from the one interface IR-1 was verified against. The gateway rejects those records correctly, per its CRC and schema checks, and the result looks exactly like a patient who is not transmitting.'],
  ['What reduces it', 'A pre-install site survey capturing cycler revision, signal strength and power arrangement; a schema-tolerant parser that logs a named rejection reason rather than discarding silently; and an installed-base register under configuration control, so the program knows which revision is in which home.'],
]}],

['h2', 'Problem 3 — Testing a patient data flow without a patient'],
['table', { widths: [22, 78], boldFirst: true, head: ['', ''],
  rows: [
  ['What it is', 'Operational testing must prove the end-to-end clinical path, but the path exists to carry real physiological events that cannot be scheduled, and the data is protected health information that cannot be freely used in test.'],
  ['Why it bites here', 'The requirement most worth proving is the one hardest to stage. KPP Alert Latency, fifteen minutes from triggering value to the monitoring nurse, needs a triggering value. Waiting for one means waiting for a patient to deteriorate.'],
  ['Concrete example', 'The pilot runs sixty days and no patient crosses the peritonitis threshold. Every element has been exercised, no alert has traversed the full path, and the system is proposed for full operation on evidence that stops one step short of the claim.'],
  ['What reduces it', 'Separate the path from the event. Inject synthetic triggering observations through a flagged test patient identity that traverses every real element and is excluded from clinical display, so latency is measured end to end on production infrastructure. Keep the fleet replay sandbox from the Module 6 review as the standing means of re-running a real event without a patient.'],
]}],

['h2', 'Problem 4 — Approvals that gate the test rather than the build'],
['table', { widths: [22, 78], boldFirst: true, head: ['', ''],
  rows: [
  ['What it is', 'Before data moves, the health system’s security review, the data agreements covering the carrier and the platform, and the institutional approvals governing a monitored patient population all have to close.'],
  ['Why it bites here', 'These are not engineering activities and they do not respond to engineering effort. They have their own queues and their own reviewers, and they gate the **test**, not the build. A fully installed, fully functional system can sit idle waiting for them.'],
  ['Concrete example', 'The EHR interface clears functional testing against the vendor sandbox in a week. The health system’s security review of that same interface takes eight to twelve weeks and must complete before any production record crosses it, so IR-3 cannot be demonstrated in the operational environment on the program schedule.'],
  ['What reduces it', 'Start the approvals in parallel with design rather than after it, and sequence installation so that the elements needing no external approval are installed and proven first. The home segment can be installed, exercised and left buffering while the EHR path is still in review, because IR-2 was written to tolerate exactly that.'],
]}],

['h2', 'The common thread'],
['p', 'None of the four is a defect. In every case the system works as specified and still cannot be ' +
  'placed in service, because installation and operational test depend on parties, sites and approvals ' +
  'the program does not control. That is why transition is treated as its own process rather than as the ' +
  'end of integration, and why it is said to **identify requirements and design gaps of its own**. Each of ' +
  'the four mitigations above is in fact a requirement that should have existed before installation ' +
  'began: a notification obligation, a site survey, a test identity, and a sequencing rule.'],
]};
