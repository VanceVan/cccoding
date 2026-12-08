module.exports = {
  sub: 'Module 12 | M12A3: 5th Discipline Futures',
  title: 'Three Critical System "Futures" for Healthcare',
  blocks: [

['p', 'Senge uses "frontiers" to mean the edges of current knowledge and practice, not the next wave of ' +
  'products. A frontier is where an organization has to experiment because its existing competence runs ' +
  'out, and his argument is that learning organizations go there deliberately rather than settling into ' +
  'comfort zones. That sets a useful test for this question. A healthcare future is critical in Senge\'s ' +
  'sense only if it **breaks something we currently rely on** — not if it merely accelerates what we ' +
  'already do. The three below are chosen on that test, and each is examined for its technological, ' +
  'organizational and societal implications in turn.'],

['h2', 'Future 1 — The learning health system: care that revises itself from its own operation'],

['p', 'The first frontier is a health system that treats every encounter as evidence and feeds that evidence ' +
  'back into practice continuously, rather than waiting for the trial-to-guideline-to-adoption cycle that ' +
  'currently takes years. **Technologically** this needs what remote monitoring and interoperability work ' +
  'is already building: observations bound to identity and provenance, carried across organizational ' +
  'boundaries in standard form, aggregated at a scale where real-world evidence becomes statistically ' +
  'meaningful.'],

['p', '**Organizationally** it is far harder, because it asks clinicians to treat practice variation as ' +
  'information rather than as deviation, and it asks institutions to change protocol on a cadence their ' +
  'governance was never built for. **Societally** it raises a question the technology cannot answer: ' +
  'evidence generated from the care of patients becomes an asset, and who owns it, who may profit from it, ' +
  'and whether a patient can decline to contribute are unresolved.'],

['p', 'The systems engineering consequence is the sharp one. The classical lifecycle assumes a system is ' +
  'specified, built, verified against that specification, fielded, and then maintained against a ' +
  '**configuration baseline**. A learning health system has no stable baseline by design. Its whole value ' +
  'is that it changes. Configuration management, verification and the entire apparatus of "the system as ' +
  'approved" have to be reconceived for something that is supposed to be a moving target. That is a ' +
  'frontier in exactly Senge\'s sense: the existing discipline does not fail, it simply stops applying.'],

['h2', 'Future 2 — The home as a clinical site, and the environment nobody owns'],

['p', 'The second frontier is the continuing migration of care out of institutions and into where people ' +
  'actually live: remote monitoring, hospital-at-home, home dialysis, home infusion. **Technologically** ' +
  'the hard part is no longer the sensing. It is operating reliably across an environment that cannot be ' +
  'standardized, surveyed in advance, or controlled, reached through infrastructure the program does not ' +
  'own.'],

['p', '**Organizationally** this inverts the staffing and liability model. A hospital controls its ' +
  'environment, its equipment and its staff; a home care program controls none of the three and is ' +
  'nonetheless accountable for the outcome. **Societally** this is the future where equity bites hardest. ' +
  'A care model that quietly presumes broadband coverage, reliable power, device literacy and an available ' +
  'caregiver redistributes its benefit toward patients who already have those things, and can widen the ' +
  'gap it was introduced to close. Senge\'s claim that learning organizations carry a moral and global ' +
  'responsibility is not decoration here: a program that does not measure who it fails to reach will not ' +
  'find out.'],

['p', 'The systems engineering consequence is one this course has already surfaced in miniature. The context ' +
  'analysis for a home monitoring system identifies a dozen external entities, most of which the program ' +
  'holds no contract with. When the operational environment is unowned, engineering leverage is replaced ' +
  'by **agreement, tolerance and instrumentation**: interface agreements where they can be obtained, ' +
  'graceful degradation where they cannot, and a reported status for every dependency so that an external ' +
  'failure is never mistaken for a clinical finding.'],

['h2', 'Future 3 — Clinical judgment shared with machines, and the accountability that has to follow'],

['p', 'The third frontier is the one most often named and least often examined: machine models participating ' +
  'in diagnosis, triage and prediction. **Technologically** the capability is largely here. What is not ' +
  'here is a settled answer to what happens when the model and the clinician disagree.'],

['p', '**Organizationally**, systems of this kind are currently built the way PD-RPM is built, with clinical ' +
  'authority deliberately held outside the system boundary so that a human always decides. That is the ' +
  'right design today and it does not scale indefinitely. A clinician who must personally adjudicate every ' +
  'machine-generated finding becomes the throughput limit, and a clinician who stops adjudicating has ' +
  'silently transferred authority without anyone deciding to. **Societally**, models learn from historical ' +
  'care, and historical care encodes historical inequity. A system that learns from the past without ' +
  'examining it automates the past.'],

['p', 'The Senge connection here is the most direct of the three. His second discipline is **mental ' +
  'models** — the tacit assumptions that govern how people in an organization act, which must be surfaced ' +
  'and tested rather than left implicit. A machine learning model is precisely a mental model, made ' +
  'explicit, operationalized and applied at a scale no individual clinician could reach. The frontier is ' +
  'not whether the technology works. It is whether institutions develop the practice of surfacing and ' +
  'testing those models the way Senge says a learning organization must, and whether leaders take up the ' +
  'roles he describes — **designer, steward and teacher** — for systems whose reasoning they did not ' +
  'write and cannot fully inspect.'],

['p', 'For systems engineering the broken assumption is verification itself. Verification compares a system ' +
  'against a specification that is fixed at the moment of test. A model that continues to learn after ' +
  'fielding has no such fixed point, and "verified" becomes a statement with a shelf life.'],

['h2', 'What the three have in common'],

['p', 'They are not three technologies. Each is a place where a discipline this course teaches stops ' +
  'applying cleanly, which is what makes them frontiers rather than trends.'],

['table', { widths: [24, 38, 38], boldFirst: true,
  head: ['Future', 'The systems engineering assumption it breaks', 'The Senge frontier it sits on'],
  rows: [
  ['Learning health system', 'That a fielded system has a stable configuration baseline to be verified and maintained against.',
   'Learning organizations push beyond existing boundaries; the five disciplines have to be integrated rather than applied piecemeal.'],
  ['Home as clinical site', 'That the operational environment can be specified, surveyed and controlled by the program.',
   'Moral and global responsibility: the system is answerable for who it reaches and who it quietly leaves out.'],
  ['Shared clinical judgment', 'That verification is a statement about a system whose behavior is fixed at the moment of test.',
   'Mental models made explicit and tested; leaders as designers, stewards and teachers of systems they did not author.'],
]}],

['p', 'Senge\'s closing argument is that complexity and interconnectedness demand holistic approaches rather ' +
  'than fragmented, short-term fixes, and these three illustrate why that is a practical claim and not a ' +
  'pious one. Each of them is usually pursued as an independent program of work, and each one fails in ' +
  'the same way when pursued alone. A learning health system built without attention to who is monitored ' +
  'learns from an unrepresentative population. Care moved into the home without a learning loop never ' +
  'discovers which patients it failed. Machine judgment deployed into either of them inherits both faults ' +
  'and applies them faster. The frontier is not any one of the three. It is the discipline of treating ' +
  'them as one system, which is the thing Senge says learning organizations have to become good at and ' +
  'most organizations are not.'],

['h2', 'What it implies for practice now'],

['p', 'Frontiers are only useful to an engineer if they change something on the current program, and all ' +
  'three of these do. **Specify for change rather than for a frozen state**: where a system is expected to ' +
  'learn, the baseline under configuration control should be the *bounds* within which it may move and the ' +
  'evidence it must produce when it does, not a single approved behavior. **Make reach a requirement, not ' +
  'a report**: if a home-based system is accountable for the patients it serves, then enrollment coverage ' +
  'and the characteristics of patients it fails to retain belong in the requirements baseline alongside ' +
  'latency and availability, because what is not specified is not measured and what is not measured is not ' +
  'found. **Treat model provenance as an interface**: any machine-generated finding that crosses into a ' +
  'clinical record should carry what produced it, on what data, and at what version, for the same reason ' +
  'a monitoring observation carries its device and timestamp.'],

['p', 'None of the three is expensive to adopt early and each is close to impossible to retrofit, which is ' +
  'the same argument this module makes about security and the same argument Kossiakoff makes about concept ' +
  'development. Senge\'s contribution is the reason it is hard: these are not technical omissions but ' +
  'organizational habits, and habits are changed by the deliberate practice of a learning organization ' +
  'rather than by a better specification.'],

]};
